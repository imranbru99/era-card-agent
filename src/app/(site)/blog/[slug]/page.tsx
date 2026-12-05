import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/db";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) return { title: "Essay" };
  return { title: post.title, description: post.excerpt };
}

export default async function BlogPostPage({ params }: Params) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post || !post.published) notFound();
  const paragraphs = post.content.split(/\n\n+/).map((part) => part.trim()).filter(Boolean);
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Journal</p>
      <h1>{post.title}</h1>
      <p className="muted">
        {post.authorName}
        {post.publishedAt ? ` · ${formatDay(post.publishedAt)}` : ""}
      </p>
      {paragraphs.map((paragraph) => (
        <p key={paragraph.slice(0, 48)}>{paragraph}</p>
      ))}
      <p>
        <Link href="/blog">All essays</Link>
      </p>
    </article>
  );
}
