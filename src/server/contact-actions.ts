"use server";

import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanEmail, cleanMultiline, cleanText, validEmail } from "@/lib/validators";
import { getSessionUser } from "@/server/session";

export async function sendMessage(_prev: FormState, formData: FormData): Promise<FormState> {
  const name = cleanText(formData.get("name"), 80);
  const email = cleanEmail(formData.get("email"));
  const subject = cleanText(formData.get("subject"), 120);
  const message = cleanMultiline(formData.get("message"), 2000);
  if (name.length < 2) return { error: "Enter your name." };
  if (!validEmail(email)) return { error: "Enter a valid email." };
  if (subject.length < 3) return { error: "Enter a subject." };
  if (message.length < 12) return { error: "Write a note of at least a sentence." };

  const row = await prisma.contactMessage.create({
    data: { name, email, subject, message },
  });
  const actor = await getSessionUser();
  await writeAudit(actor?.id ?? null, "contact.create", "ContactMessage", row.id, `${subject} from ${email}.`);
  redirect("/contact?saved=1");
}
