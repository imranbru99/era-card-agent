import Link from "next/link";
import { EraFace, Flash } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { can } from "@/lib/permissions";
import type { CardFace, SessionUser } from "@/lib/types";
import { deleteCard, markCard } from "@/server/card-actions";

export function CardPanel({
  card,
  user,
  returnTo,
  saved,
  error,
}: {
  card: CardFace & { author: { name: string }; reader: { name: string } | null };
  user: SessionUser;
  returnTo: "desk" | "admin";
  saved?: string;
  error?: string;
}) {
  const write = can(user, "cards.write");
  const mark = can(user, "cards.mark") || write;
  const base = returnTo === "admin" ? "/admin/cards" : "/desk/cards";
  return (
    <div className="split">
      <div>
        <Flash saved={saved} error={error} />
        <EraFace year={card.year} sentence={card.sentence} read={card.read} />
      </div>
      <aside className="panel">
        <p>
          Written by {card.author.name}. {card.note || "No desk note."}
        </p>
        {card.read ? (
          <p>
            Marked read{card.reader ? ` by ${card.reader.name}` : ""}
            {card.markedAt ? ` on ${formatWhen(card.markedAt)}` : ""}.
          </p>
        ) : (
          <p>Not marked read. An unread card stays on the shelf and adds nothing to the filed count.</p>
        )}
        {mark ? (
          <form action={markCard} className="cluster">
            <input type="hidden" name="id" value={card.id} />
            <input type="hidden" name="read" value={card.read ? "no" : "yes"} />
            <input type="hidden" name="returnTo" value={returnTo} />
            <button className="btn btn-sepia" type="submit">
              {card.read ? "Mark unread" : "Mark read"}
            </button>
          </form>
        ) : null}
        {write ? (
          <p>
            <Link href={`${base}/${card.id}/edit`}>Edit the year or sentence</Link>
          </p>
        ) : (
          <p className="muted">Learners mark the card. They do not rewrite the sentence.</p>
        )}
        {write ? (
          <form action={deleteCard} className="fields">
            <input type="hidden" name="id" value={card.id} />
            <input type="hidden" name="returnTo" value={returnTo} />
            <label className="check">
              <input type="checkbox" name="confirm" />
              Remove this card from the shelf
            </label>
            <button className="btn btn-danger" type="submit">
              Remove card
            </button>
          </form>
        ) : null}
      </aside>
    </div>
  );
}
