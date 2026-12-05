import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { deletePost } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function EditPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const [, query] = await Promise.all([requirePermission("blog.write"), searchParams]);
  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();
  return (
    <div className="narrow">
      <PageIntro kicker="Journal" title={post.title} />
      <Flash saved={query.saved} error={query.error} />
      <PostForm post={post} />
      <form action={deletePost} className="fields" style={{ marginTop: "1rem" }}>
        <input type="hidden" name="id" value={post.id} />
        <label className="check">
          <input type="checkbox" name="confirm" />
          Remove this essay
        </label>
        <button className="btn btn-danger" type="submit">
          Delete essay
        </button>
      </form>
    </div>
  );
}
