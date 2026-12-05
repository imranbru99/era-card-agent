import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteMedia, saveMedia } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function MediaPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const [, query] = await Promise.all([requirePermission("content.write"), searchParams]);
  const assets = await prisma.mediaAsset.findMany({ orderBy: { name: "asc" } });
  return (
    <div>
      <PageIntro kicker="Paper" title="The card stock register." lede="These are notes about paper. The desk does not upload a file." />
      <Flash saved={query.saved} error={query.error} />
      {assets.map((asset) => (
        <form action={saveMedia} className="panel fields" key={asset.id} style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={asset.id} />
          <label>
            Name
            <input name="name" defaultValue={asset.name} />
          </label>
          <label>
            Note
            <input name="note" defaultValue={asset.note} />
          </label>
          <button className="btn btn-sepia" type="submit">
            Save
          </button>
        </form>
      ))}
      {assets.map((asset) => (
        <form action={deleteMedia} key={`del-${asset.id}`}>
          <input type="hidden" name="id" value={asset.id} />
          <button className="btn btn-danger" type="submit">
            Remove {asset.name}
          </button>
        </form>
      ))}
      <h2>Add a paper note</h2>
      <form action={saveMedia} className="fields">
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Note
          <input name="note" required />
        </label>
        <button className="btn btn-line" type="submit">
          Add note
        </button>
      </form>
    </div>
  );
}
