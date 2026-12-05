import type { Metadata } from "next";
import { EraFace, PageIntro } from "@/components/bits";
import { listCards } from "@/lib/shelf";

export const metadata: Metadata = {
  title: "Shelf",
  description: "The public Era Card shelf: a year in the corner and one true sentence on each card.",
};

export default async function ShelfPage() {
  const cards = await listCards();
  return (
    <div className="wrap section">
      <PageIntro
        kicker="Shelf"
        title="Cards on the paper."
        lede="Each card is a year and one sentence a person wrote. Marked read is a learner's mark, not a score."
      />
      {cards.length ? (
        <div className="grid-3">
          {cards.map((card) => (
            <EraFace key={card.id} year={card.year} sentence={card.sentence} read={card.read} />
          ))}
        </div>
      ) : (
        <p className="note-wait">The shelf is empty until an admin writes a card.</p>
      )}
    </div>
  );
}
