"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import { enqueueReadCount } from "@/lib/jobs";
import { can } from "@/lib/permissions";
import type { FormState } from "@/lib/types";
import { cleanSentence, cleanText, cleanYear } from "@/lib/validators";
import { requireUser } from "@/server/session";

function refresh() {
  revalidatePath("/");
  revalidatePath("/shelf");
  revalidatePath("/count");
  revalidatePath("/year");
  revalidatePath("/desk");
  revalidatePath("/desk/cards");
  revalidatePath("/desk/count");
  revalidatePath("/admin");
  revalidatePath("/admin/cards");
  revalidatePath("/admin/charts");
}

function basePath(returnTo: string, actor: { role: string; permissions: string[] }) {
  return returnTo === "admin" && can(actor, "cards.write") ? "/admin/cards" : "/desk/cards";
}

export async function saveCard(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requireUser();
  if (!can(actor, "cards.write")) {
    return { error: "Learners mark a card read. Writing a year and a sentence stays with the desk." };
  }

  const id = String(formData.get("id") || "");
  const year = cleanYear(formData.get("year"));
  const sentence = cleanSentence(formData.get("sentence"));
  const note = cleanText(formData.get("note"), 240);
  const returnTo = String(formData.get("returnTo") || "desk");
  const base = basePath(returnTo, actor);

  if (!year) return { error: "Enter a year from 1 through the current calendar year." };
  if (!sentence) {
    return { error: "Enter one short true sentence. It must end with a single period and stay under 140 characters." };
  }

  const clash = await prisma.eraCard.findFirst({
    where: { year, sentence, ...(id ? { NOT: { id } } : {}) },
  });
  if (clash) return { error: "That year and sentence are already on the shelf." };

  if (id) {
    const existing = await prisma.eraCard.findUnique({ where: { id } });
    if (!existing) return { error: "That card is no longer on the shelf." };
    await prisma.eraCard.update({
      where: { id },
      data: { year, sentence, note },
    });
    await enqueueReadCount(actor.id);
    await writeAudit(actor.id, "card.update", "EraCard", id, `${year}: ${sentence}`);
    refresh();
    redirect(`${base}/${id}?saved=1`);
  }

  const created = await prisma.eraCard.create({
    data: { year, sentence, note, read: false, authorId: actor.id },
  });
  await enqueueReadCount(actor.id);
  await writeAudit(actor.id, "card.create", "EraCard", created.id, `${year}: ${sentence}`);
  refresh();
  redirect(`${base}/${created.id}?saved=1`);
}

export async function markCard(formData: FormData) {
  const actor = await requireUser();
  if (!can(actor, "cards.mark") && !can(actor, "cards.write")) redirect("/forbidden");
  const id = String(formData.get("id") || "");
  const readRaw = String(formData.get("read") || "");
  const returnTo = String(formData.get("returnTo") || "desk");
  const base = basePath(returnTo, actor);
  if (readRaw !== "yes" && readRaw !== "no") redirect(`${base}/${id}?error=mark`);
  const existing = await prisma.eraCard.findUnique({ where: { id } });
  if (!existing) redirect(base);
  const read = readRaw === "yes";
  await prisma.eraCard.update({
    where: { id },
    data: {
      read,
      readerId: read ? actor.id : null,
      markedAt: read ? new Date() : null,
    },
  });
  await enqueueReadCount(actor.id);
  await writeAudit(
    actor.id,
    read ? "card.read" : "card.unread",
    "EraCard",
    id,
    `${existing.year} marked ${read ? "read" : "unread"}.`,
  );
  refresh();
  redirect(`${base}/${id}?saved=1`);
}

export async function deleteCard(formData: FormData) {
  const actor = await requireUser();
  if (!can(actor, "cards.write")) redirect("/forbidden");
  const id = String(formData.get("id") || "");
  const returnTo = String(formData.get("returnTo") || "desk");
  const base = basePath(returnTo, actor);
  if (formData.get("confirm") !== "on") redirect(`${base}/${id}?error=confirm`);
  const existing = await prisma.eraCard.findUnique({ where: { id } });
  if (!existing) redirect(base);
  await prisma.eraCard.delete({ where: { id } });
  await enqueueReadCount(actor.id);
  await writeAudit(actor.id, "card.delete", "EraCard", id, `Removed ${existing.year}: ${existing.sentence}`);
  refresh();
  redirect(`${base}?saved=1`);
}
