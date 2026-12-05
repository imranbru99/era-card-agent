import type { Metadata } from "next";
import Link from "next/link";
import { CountBlock, EraFace } from "@/components/bits";
import { BLURB } from "@/lib/copy";
import { prisma } from "@/lib/db";
import { listCards, shelfFile } from "@/lib/shelf";

export const metadata: Metadata = {
  title: "A year in the corner",
  description: BLURB,
};

export default async function HomePage() {
  const [cards, shelf, quotes] = await Promise.all([
    listCards(),
    shelfFile(),
    prisma.testimonial.findMany({ where: { published: true }, orderBy: { sortOrder: "asc" }, take: 3 }),
  ]);
  const lead = cards.find((card) => !card.read) ?? cards[0];

  return (
    <div className="wrap">
      <section className="section">
        <p className="kicker">Sepia paper</p>
        <h1>A year in the corner. One true sentence.</h1>
        <p className="lede">
          An admin writes a year and one short sentence that is true. A learner marks the card read. READ_COUNT files
          how many cards are marked read. Era Card does not invent the history.
        </p>
        <p className="cluster">
          <Link className="btn btn-sepia" href="/shelf">
            Open the shelf
          </Link>
          <Link className="btn btn-line" href="/reading">
            How a learner marks a card
          </Link>
        </p>
      </section>
      <section className="grid-2 section">
        {lead ? <EraFace year={lead.year} sentence={lead.sentence} read={lead.read} href="/shelf" /> : null}
        <CountBlock
          count={shelf.filedCount}
          label={
            shelf.readEnabled
              ? `${shelf.detail} readEnabled is on.`
              : "readEnabled is off, so the next job leaves this number where it is."
          }
        />
      </section>
      <section className="section">
        <h2>Three steps, and nothing invented</h2>
        <div className="grid-3">
          <article className="panel">
            <h3>Write</h3>
            <p>An admin or a steward enters a year and one sentence that ends with a period. The desk does not draft it.</p>
          </article>
          <article className="panel">
            <h3>Mark</h3>
            <p>A learner marks the card read. Unread cards stay visible and add nothing to the filed count.</p>
          </article>
          <article className="panel">
            <h3>File</h3>
            <p>READ_COUNT writes the number of cards marked read. The seed shelf files 2.</p>
          </article>
        </div>
      </section>
      <section className="section">
        <h2>On the shelf</h2>
        <div className="grid-3">
          {cards.map((card) => (
            <EraFace key={card.id} year={card.year} sentence={card.sentence} read={card.read} href="/shelf" />
          ))}
        </div>
      </section>
      {quotes.length ? (
        <section className="section">
          <h2>From the desk</h2>
          <div className="grid-3">
            {quotes.map((quote) => (
              <blockquote className="panel" key={quote.id}>
                <p>{quote.quote}</p>
                <p className="muted">
                  {quote.name}, {quote.role}
                </p>
              </blockquote>
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
