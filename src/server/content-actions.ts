"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { writeAudit } from "@/lib/audit";
import { prisma } from "@/lib/db";
import type { FormState } from "@/lib/types";
import { cleanMultiline, cleanText, slugify } from "@/lib/validators";
import { requirePermission } from "@/server/session";

export async function savePost(_prev: FormState, formData: FormData): Promise<FormState> {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  const title = cleanText(formData.get("title"), 140);
  const excerpt = cleanText(formData.get("excerpt"), 240);
  const content = cleanMultiline(formData.get("content"), 12000);
  const authorName = cleanText(formData.get("authorName"), 80) || actor.name;
  const published = formData.get("published") === "on";
  let slug = slugify(String(formData.get("slug") || "")) || slugify(title);
  if (title.length < 4) return { error: "Enter a title." };
  if (excerpt.length < 12) return { error: "Enter a short excerpt." };
  if (content.length < 40) return { error: "Write the essay before saving." };
  if (!slug) return { error: "Enter a slug made of letters and numbers." };

  const clash = await prisma.blogPost.findFirst({
    where: { slug, ...(id ? { NOT: { id } } : {}) },
  });
  if (clash) slug = `${slug}-${Date.now().toString().slice(-4)}`;

  const data = {
    title,
    slug,
    excerpt,
    content,
    authorName,
    published,
    publishedAt: published ? new Date() : null,
  };

  if (id) {
    const existing = await prisma.blogPost.findUnique({ where: { id } });
    if (!existing) return { error: "That essay is gone." };
    await prisma.blogPost.update({
      where: { id },
      data: { ...data, publishedAt: published ? existing.publishedAt ?? new Date() : null },
    });
    await writeAudit(actor.id, "blog.update", "BlogPost", id, title);
    revalidatePath("/blog");
    revalidatePath(`/blog/${slug}`);
    revalidatePath("/admin/blog");
    redirect(`/admin/blog/${id}?saved=1`);
  }

  const created = await prisma.blogPost.create({ data });
  await writeAudit(actor.id, "blog.create", "BlogPost", created.id, title);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect(`/admin/blog/${created.id}?saved=1`);
}

export async function deletePost(formData: FormData) {
  const actor = await requirePermission("blog.write");
  const id = String(formData.get("id") || "");
  if (formData.get("confirm") !== "on") redirect(`/admin/blog/${id}?error=confirm`);
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) redirect("/admin/blog");
  await prisma.blogPost.delete({ where: { id } });
  await writeAudit(actor.id, "blog.delete", "BlogPost", id, existing.title);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog?saved=1");
}

export async function saveTestimonial(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const role = cleanText(formData.get("role"), 80);
  const quote = cleanText(formData.get("quote"), 400);
  const published = formData.get("published") === "on";
  const sortOrder = Number(formData.get("sortOrder") || 0);
  if (name.length < 2 || role.length < 2 || quote.length < 12) redirect("/admin/testimonials?error=fields");
  if (id) {
    await prisma.testimonial.update({
      where: { id },
      data: { name, role, quote, published, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 },
    });
    await writeAudit(actor.id, "quote.update", "Testimonial", id, name);
  } else {
    const created = await prisma.testimonial.create({
      data: { name, role, quote, published, sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0 },
    });
    await writeAudit(actor.id, "quote.create", "Testimonial", created.id, name);
  }
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function deleteTestimonial(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  await prisma.testimonial.delete({ where: { id } });
  await writeAudit(actor.id, "quote.delete", "Testimonial", id, "Removed a quote.");
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  redirect("/admin/testimonials?saved=1");
}

export async function savePlan(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const priceText = cleanText(formData.get("priceText"), 40);
  const period = cleanText(formData.get("period"), 40);
  const description = cleanText(formData.get("description"), 240);
  const features = cleanMultiline(formData.get("features"), 800);
  const highlighted = formData.get("highlighted") === "on";
  const active = formData.get("active") === "on";
  if (!id || name.length < 2 || priceText.length < 1) redirect("/admin/pricing?error=fields");
  await prisma.pricingPlan.update({
    where: { id },
    data: { name, priceText, period, description, features, highlighted, active },
  });
  await writeAudit(actor.id, "plan.update", "PricingPlan", id, name);
  revalidatePath("/pricing");
  revalidatePath("/admin/pricing");
  redirect("/admin/pricing?saved=1");
}

export async function saveMedia(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  const name = cleanText(formData.get("name"), 80);
  const note = cleanText(formData.get("note"), 240);
  if (name.length < 2 || note.length < 8) redirect("/admin/media?error=fields");
  if (id) {
    await prisma.mediaAsset.update({ where: { id }, data: { name, note } });
    await writeAudit(actor.id, "paper.update", "MediaAsset", id, name);
  } else {
    const created = await prisma.mediaAsset.create({ data: { name, note } });
    await writeAudit(actor.id, "paper.create", "MediaAsset", created.id, name);
  }
  revalidatePath("/admin/media");
  redirect("/admin/media?saved=1");
}

export async function deleteMedia(formData: FormData) {
  const actor = await requirePermission("content.write");
  const id = String(formData.get("id") || "");
  await prisma.mediaAsset.delete({ where: { id } });
  await writeAudit(actor.id, "paper.delete", "MediaAsset", id, "Removed a paper note.");
  revalidatePath("/admin/media");
  redirect("/admin/media?saved=1");
}

export async function setMessageHandled(formData: FormData) {
  const actor = await requirePermission("messages.read");
  const id = String(formData.get("id") || "");
  const handled = formData.get("handled") === "on";
  await prisma.contactMessage.update({ where: { id }, data: { handled } });
  await writeAudit(actor.id, "contact.update", "ContactMessage", id, handled ? "Marked handled." : "Marked open.");
  revalidatePath("/admin/contacts");
  revalidatePath(`/admin/contacts/${id}`);
  redirect(`/admin/contacts/${id}?saved=1`);
}
