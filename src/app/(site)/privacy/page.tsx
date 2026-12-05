import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy",
  description: "What Era Card stores on this install: accounts, cards, read marks, notices, and contact notes.",
};

export default function PrivacyPage() {
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Privacy</p>
      <h1>What stays on this install.</h1>
      <p>
        Era Card keeps accounts, password hashes, era cards, read marks, in-app notices, audit lines, journal essays,
        and contact notes in a SQLite file at prisma/dev.db. Passwords are hashed with bcrypt. The session is an HS256
        JWT in an httpOnly cookie.
      </p>
      <p>
        The app does not sell data, does not send email, and does not pass a sentence to a model. A contact form stores
        the note for the office. CSV downloads are available only after sign-in.
      </p>
      <p>
        You may ask an admin to correct your name or to close a learner account. An admin cannot delete an account that
        still authored cards until those cards are removed or rewritten by someone else. Staff cannot delete users.
      </p>
      <p>Public pages show the year, the sentence, and whether a card is marked read. They do not show email addresses.</p>
    </article>
  );
}
