import Link from "next/link";
import { EraFace, PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { listCards } from "@/lib/shelf";
import { requireUser } from "@/server/session";

export default async function DeskCardsPage() {
  const user = await requireUser();
  const cards = await listCards();
  return (
    <div>
      <PageIntro kicker="Shelf" title="Cards" lede="Open a card to mark it read. Writers can change the year and the sentence." />
      {can(user, "cards.write") ? (
        <p>
          <Link className="btn btn-sepia" href="/desk/cards/new">
            Write a card
          </Link>
        </p>
      ) : (
        <p className="muted">An admin writes the year and the sentence. You mark the card read.</p>
      )}
      <div className="grid-3">
        {cards.map((card) => (
          <EraFace key={card.id} year={card.year} sentence={card.sentence} read={card.read} href={`/desk/cards/${card.id}`} />
        ))}
      </div>
    </div>
  );
}
