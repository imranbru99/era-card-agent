import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "If a page fails",
  description: "What to do when Era Card cannot finish a save. The filed count still changes only when READ_COUNT runs.",
};

export default function ServerErrorPage() {
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Recovery</p>
      <h1>If a save does not finish</h1>
      <p>
        Era Card stores cards in SQLite on this install. A failed request does not invent a sentence and does not change
        the filed count by itself. READ_COUNT is the only job that writes that number, and only while readEnabled is on.
      </p>
      <p>Sign in again if the session cookie expired. Then open the card and confirm the year and the sentence.</p>
      <p>If the office will not load, an admin can run npm run jobs for any READ_COUNT work already queued.</p>
      <p>
        <Link href="/contact">Write to the desk</Link> if a card you can see does not match the sentence you saved.
      </p>
    </article>
  );
}
