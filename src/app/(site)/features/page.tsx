import type { Metadata } from "next";
import { loadBrand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Features",
  description: "Roles, READ_COUNT, CSV export, a journal, and a dark and light toggle on sepia paper.",
};

const items = [
  ["Year stamp", "Every card shows the year in the corner, in light sepia and in the dark theme."],
  ["One sentence", "The writer enters one short sentence that ends with a single period. The desk does not generate it."],
  ["Read mark", "A learner marks a card read or unread. The sentence is left alone."],
  ["READ_COUNT", "The job files how many cards are marked read. An office button and npm run jobs run the same worker."],
  ["readEnabled", "Turn the flag off and the job skips. The stored count stays where it was."],
  ["Roles", "ADMIN, STAFF, and USER. Staff cannot edit roles or delete users in the server actions."],
  ["CSV", "Signed-in readers can download the shelf. Staff and admin exports include writer and reader names."],
  ["Journal", "Real essays live in the journal and can be edited in the office."],
  ["Audit", "Sign-ins, card edits, read marks, and job runs are written to the audit log."],
  ["No extras", "No Redis, no outbound email, no checkout, no file upload, and no live model."],
];

export default async function FeaturesPage() {
  const brand = await loadBrand();
  return (
    <div className="wrap section">
      <p className="kicker">Features</p>
      <h1>What the desk actually does.</h1>
      <p className="lede">
        {brand.deskName} is running with readEnabled {brand.readEnabled ? "on" : "off"}. Support mail for this install
        is {brand.supportEmail}, stored for the contact page. The app does not send that mail itself.
      </p>
      <div className="grid-2">
        {items.map(([title, body]) => (
          <article className="panel" key={title}>
            <h2>{title}</h2>
            <p>{body}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
