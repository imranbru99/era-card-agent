import { PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function AdminNoticesPage() {
  await requirePermission("notifications.read");
  const notes = await prisma.notification.findMany({
    orderBy: { createdAt: "desc" },
    take: 60,
    include: { user: true },
  });
  return (
    <div>
      <PageIntro kicker="Notices" title="Notices across accounts." />
      {notes.length ? (
        notes.map((note) => (
          <article className="panel" key={note.id} style={{ marginBottom: "0.8rem" }}>
            <h2>{note.title}</h2>
            <p>{note.body}</p>
            <p className="muted">
              {note.user.name} · {formatWhen(note.createdAt)} · {note.read ? "Read" : "New"}
            </p>
          </article>
        ))
      ) : (
        <p className="note-wait">No notices yet.</p>
      )}
    </div>
  );
}
