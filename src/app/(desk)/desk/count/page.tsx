import { CountBlock, PageIntro } from "@/components/bits";
import { shelfFile } from "@/lib/shelf";

export default async function DeskCountPage() {
  const shelf = await shelfFile();
  return (
    <div className="narrow">
      <PageIntro
        kicker="READ_COUNT"
        title="Filed count"
        lede="This is the number the job last wrote. It counts cards marked read, not cards merely sitting on the shelf."
      />
      <CountBlock count={shelf.filedCount} label={shelf.detail} />
      <p>
        Marked read now: {shelf.readCards}. Unread now: {shelf.unreadCards}. readEnabled is {shelf.readEnabled ? "on" : "off"}.
      </p>
    </div>
  );
}
