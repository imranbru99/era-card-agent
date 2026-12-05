import type { Metadata } from "next";
import Link from "next/link";
import { formatDay } from "@/lib/format";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "Journal",
  description: "Essays from the Era Card desk about the year stamp, READ_COUNT, and the three seed sentences.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
  });
  return (
    <div className="wrap narrow section">
      <p className="kicker">Journal</p>
      <h1>Notes from the sepia desk.</h1>
      {posts.length ? (
        posts.map((post) => (
          <article className="panel" key={post.id} style={{ marginBottom: "0.8rem" }}>
            <h2>
              <Link href={`/blog/${post.slug}`}>{post.title}</Link>
            </h2>
            <p>{post.excerpt}</p>
            <p className="muted">
              {post.authorName}
              {post.publishedAt ? ` · ${formatDay(post.publishedAt)}` : ""}
            </p>
          </article>
        ))
      ) : (
        <p className="note-wait">No essay is published yet.</p>
      )}
    </div>
  );
}
