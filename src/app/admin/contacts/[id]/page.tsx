import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { setMessageHandled } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function ContactDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const { id } = await params;
  const [, query] = await Promise.all([requirePermission("messages.read"), searchParams]);
  const row = await prisma.contactMessage.findUnique({ where: { id } });
  if (!row) notFound();
  return (
    <article className="narrow">
      <PageIntro kicker={row.email} title={row.subject} lede={`From ${row.name}`} />
      <Flash saved={query.saved} />
      <div className="panel">
        {row.message.split("\n").map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
      <form action={setMessageHandled} className="fields">
        <input type="hidden" name="id" value={row.id} />
        <label className="check">
          <input type="checkbox" name="handled" defaultChecked={row.handled} />
          Handled
        </label>
        <button className="btn btn-sepia" type="submit">
          Update
        </button>
      </form>
    </article>
  );
}
