import { Flash, PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { markAllNotices, markNotice } from "@/server/account-actions";
import { requireUser } from "@/server/session";

export default async function DeskNoticesPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [user, query] = await Promise.all([requireUser(), searchParams]);
  const notes = await prisma.notification.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    take: 40,
  });
  return (
    <div>
      <PageIntro kicker="Notices" title="Filed-count notes" lede="These stay on the desk. Era Card does not email them." />
      <Flash saved={query.saved} />
      {notes.some((note) => !note.read) ? (
        <form action={markAllNotices}>
          <button className="btn btn-line" type="submit">
            Mark all read
          </button>
        </form>
      ) : null}
      {notes.length ? (
        notes.map((note) => (
          <article className="panel" key={note.id} style={{ marginTop: "0.8rem" }}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <p className="muted">
              {formatWhen(note.createdAt)} · {note.read ? "Read" : "New"}
            </p>
            {note.read ? null : (
              <form action={markNotice}>
                <input type="hidden" name="id" value={note.id} />
                <button className="btn btn-line" type="submit">
                  Mark read
                </button>
              </form>
            )}
          </article>
        ))
      ) : (
        <p className="note-wait">No notices yet. They appear after READ_COUNT files a count.</p>
      )}
    </div>
  );
}
