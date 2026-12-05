import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requirePermission("jobs.read");
  const job = await prisma.job.findUnique({ where: { id }, include: { createdBy: true } });
  if (!job) notFound();
  return (
    <article className="narrow">
      <PageIntro kicker={job.status} title={job.type} lede={job.result || job.lastError || "No result recorded yet."} />
      <div className="panel">
        <p>Queued {formatWhen(job.createdAt)}</p>
        <p>Attempts {job.attempts}</p>
        <p>Payload {job.payload}</p>
        <p>Opened by {job.createdBy?.name || "the system"}</p>
      </div>
    </article>
  );
}
