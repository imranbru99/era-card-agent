import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [, query] = await Promise.all([requirePermission("blog.write"), searchParams]);
  const posts = await prisma.blogPost.findMany({ orderBy: { updatedAt: "desc" } });
  return (
    <div>
      <PageIntro kicker="Journal" title="Essays." />
      <Flash saved={query.saved} />
      <p>
        <Link className="btn btn-sepia" href="/admin/blog/new">
          New essay
        </Link>
      </p>
      <ul className="list">
        {posts.map((post) => (
          <li key={post.id}>
            <Link href={`/admin/blog/${post.id}`}>{post.title}</Link>
            {post.published ? " · published" : " · draft"}
          </li>
        ))}
      </ul>
    </div>
  );
}
