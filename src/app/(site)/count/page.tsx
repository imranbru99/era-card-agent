import type { Metadata } from "next";
import { CountBlock } from "@/components/bits";
import { shelfFile } from "@/lib/shelf";

export const metadata: Metadata = {
  title: "Filed count",
  description: "The number READ_COUNT last wrote for cards marked read on the Era Card shelf.",
};

export default async function CountPage() {
  const shelf = await shelfFile();
  return (
    <div className="wrap narrow section">
      <p className="kicker">READ_COUNT</p>
      <h1>How many cards are marked read.</h1>
      <CountBlock count={shelf.filedCount} label={shelf.detail} />
      <p>
        Cards currently marked read: {shelf.readCards}. Cards not marked read: {shelf.unreadCards}. The filed count
        matches the read marks after the job runs. If someone marks a card and the job is still waiting, the two
        numbers can differ until an admin runs the queue or you run npm run jobs.
      </p>
      <p>
        readEnabled is {shelf.readEnabled ? "on" : "off"}. While it is off, READ_COUNT records a skip and leaves the
        filed count unchanged.
      </p>
    </div>
  );
}
