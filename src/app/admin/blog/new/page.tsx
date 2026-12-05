import { PageIntro } from "@/components/bits";
import { PostForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export default async function NewPostPage() {
  await requirePermission("blog.write");
  return (
    <div className="narrow">
      <PageIntro kicker="Journal" title="New essay" lede="Write about the desk. Do not invent a historical event." />
      <PostForm />
    </div>
  );
}
