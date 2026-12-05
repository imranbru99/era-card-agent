"use server";

import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanText } from "@/lib/validators";
import { requireUser } from "@/server/session";

export async function saveProfile(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const name = cleanText(formData.get("name"), 80);
  const phone = cleanText(formData.get("phone"), 40);
  const title = cleanText(formData.get("title"), 80);
  const desk = cleanText(formData.get("desk"), 80) || "Sepia desk";
  const notifyOnFile = formData.get("notifyOnFile") === "on";
  if (name.length < 2) return { error: "Enter your name." };

  await prisma.user.update({
    where: { id: user.id },
    data: { name, phone, title, desk, notifyOnFile },
  });
  await writeAudit(user.id, "profile.update", "User", user.id, `Updated the desk profile for ${user.email}.`);
  revalidatePath("/desk/profile");
  revalidatePath("/desk");
  redirect("/desk/profile?saved=1");
}

export async function savePassword(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const current = String(formData.get("current") || "");
  const next = String(formData.get("next") || "");
  const row = await prisma.user.findUnique({ where: { id: user.id } });
  if (!row || !(await bcrypt.compare(current, row.passwordHash))) {
    return { error: "The current password does not match." };
  }
  if (next.length < 8 || next.length > 72) return { error: "Use a password of 8 to 72 characters." };
  await prisma.user.update({
    where: { id: user.id },
    data: { passwordHash: await bcrypt.hash(next, 10) },
  });
  await writeAudit(user.id, "profile.password", "User", user.id, "Changed the desk password.");
  revalidatePath("/desk/profile");
  redirect("/desk/profile?saved=1");
}

export async function markNotice(formData: FormData) {
  const user = await requireUser();
  const id = String(formData.get("id") || "");
  await prisma.notification.updateMany({
    where: { id, userId: user.id },
    data: { read: true },
  });
  revalidatePath("/desk/notifications");
  revalidatePath("/desk");
  redirect("/desk/notifications?saved=1");
}

export async function markAllNotices() {
  const user = await requireUser();
  await prisma.notification.updateMany({
    where: { userId: user.id, read: false },
    data: { read: true },
  });
  revalidatePath("/desk/notifications");
  redirect("/desk/notifications?saved=1");
}
