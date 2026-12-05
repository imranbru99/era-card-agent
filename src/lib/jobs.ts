import { writeAudit } from "./audit";
import { prisma } from "./db";
import { readEnabled } from "./settings";

export const READ_FILE_ID = "shelf";

export async function fileReadCount(actorId: string | null) {
  if (!(await readEnabled())) {
    const detail = "Skipped READ_COUNT because readEnabled is off. The filed count was left unchanged.";
    await writeAudit(actorId, "read.skip", "ReadFile", READ_FILE_ID, detail);
    return detail;
  }

  const readCount = await prisma.eraCard.count({ where: { read: true } });
  const detail = `READ_COUNT filed ${readCount} card${readCount === 1 ? "" : "s"} marked read.`;
  await prisma.readFile.upsert({
    where: { id: READ_FILE_ID },
    update: { readCount, detail, skipped: false, filedAt: new Date() },
    create: { id: READ_FILE_ID, readCount, detail, skipped: false },
  });
  await writeAudit(actorId, "read.file", "ReadFile", READ_FILE_ID, detail);

  const readers = await prisma.user.findMany({
    where: { notifyOnFile: true, active: true },
    select: { id: true },
  });
  if (readers.length) {
    await prisma.notification.createMany({
      data: readers.map((reader) => ({
        userId: reader.id,
        title: `Filed count ${readCount}`,
        body: detail,
      })),
    });
  }
  return detail;
}

export async function enqueueReadCount(createdById: string | null) {
  const pending = await prisma.job.findFirst({ where: { type: "READ_COUNT", status: "pending" } });
  if (pending) return pending;
  return prisma.job.create({
    data: {
      type: "READ_COUNT",
      payload: JSON.stringify({ scope: "cards-marked-read" }),
      status: "pending",
      runAt: new Date(),
      createdById,
    },
  });
}

async function runJob(type: string, actorId: string | null) {
  if (type !== "READ_COUNT") {
    throw new Error(`No handler is registered for job type ${type}.`);
  }
  return fileReadCount(actorId);
}

export async function processDueJobs(now = new Date()) {
  const due = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: now } },
    orderBy: { runAt: "asc" },
    take: 25,
  });
  const summary = { processed: 0, completed: 0, failed: 0 };

  for (const job of due) {
    const locked = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "processing", attempts: { increment: 1 } },
    });
    if (locked.count === 0) continue;
    summary.processed += 1;
    try {
      const result = await runJob(job.type, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: result.slice(0, 4000), lastError: "" },
      });
      summary.completed += 1;
    } catch (error) {
      const message = error instanceof Error ? error.message : "Job failed";
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "failed", lastError: message.slice(0, 1000) },
      });
      summary.failed += 1;
    }
  }

  return summary;
}
