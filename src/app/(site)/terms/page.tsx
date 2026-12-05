import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms for using Era Card. The filed count is a tally of read marks, not a verdict on the sentence.",
};

export default function TermsPage() {
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Terms</p>
      <h1>The sentence is the writer&apos;s.</h1>
      <p>
        Era Card stores the year and the sentence a person with write access entered. The software does not check the
        sentence against an archive and does not invent a replacement. If a sentence is wrong, correct it on the desk.
      </p>
      <p>
        The filed count is how many cards are marked read after READ_COUNT runs. It is not a grade, a citation, or a
        promise that a learner understood the year. Unread cards remain on the shelf.
      </p>
      <p>
        Rates on the public page are descriptions. This install has no checkout. Roles are ADMIN, STAFF, and USER.
        Staff may not edit roles or delete users.
      </p>
      <p>Use the desk for short true sentences you are willing to stand behind. Do not use it to publish a claim you know is false.</p>
    </article>
  );
}
