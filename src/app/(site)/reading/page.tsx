import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Reading",
  description: "How a learner marks an Era Card read, and what an unread card does to the filed count.",
};

export default function ReadingPage() {
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Reading</p>
      <h1>Mark the card. Leave the sentence.</h1>
      <p>
        A learner signs in, opens a card, and presses Mark read. The year and the sentence stay as the admin wrote
        them. Marking unread clears the reader name and asks READ_COUNT to look at the shelf again.
      </p>
      <p>
        The job does not run on a timer in the background. It runs when an admin presses the office button, or when
        someone runs npm run jobs for work already queued. Saving a mark places READ_COUNT on the queue.
      </p>
      <p>
        An unread card is still a card. It appears on the shelf with the year in the corner. It is absent from the
        filed count until someone marks it read and the job runs while readEnabled is on.
      </p>
      <p>
        <Link href="/count">See the filed count</Link> or <Link href="/register">open a learner desk</Link>.
      </p>
    </article>
  );
}
