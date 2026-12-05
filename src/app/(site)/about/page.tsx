import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "Era Card is a sepia reading desk for one true sentence and the year it belongs to.",
};

export default function AboutPage() {
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">About</p>
      <h1>A card, not an essay.</h1>
      <p>
        Era Card is a small desk for tutors, archives, and evening classes that want a year and one true sentence on
        paper-colored screens. The year sits in the corner so the sentence can stay short.
      </p>
      <p>
        An admin writes the card. A learner marks it read. Staff can write cards and run the job. Staff cannot edit
        roles or delete users. Those checks live in the server actions, not only in the buttons.
      </p>
      <p>
        The product does not call a model, send email, take payment, or accept an upload. The sentence on a card is the
        sentence a person typed. If it is wrong, a person with write access corrects it.
      </p>
      <p>
        The public shelf shows the cards stored on this install. The seed keeps three sentences that name well-known
        events: people landed on the Moon in 1969, the Montgomery bus boycott began in 1955, and the Berlin Wall opened
        in 1989. Two of those cards are marked read.
      </p>
      <p>
        <Link href="/shelf">Read the shelf</Link> or <Link href="/blog">open the journal</Link>.
      </p>
    </article>
  );
}
