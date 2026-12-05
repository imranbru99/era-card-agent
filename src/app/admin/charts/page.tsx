import { PageIntro } from "@/components/bits";
import { shelfFile } from "@/lib/shelf";

export default async function ChartsPage() {
  const shelf = await shelfFile();
  const total = shelf.readCards + shelf.unreadCards;
  const readWidth = total ? Math.round((shelf.readCards / total) * 100) : 0;
  const unreadWidth = total ? Math.round((shelf.unreadCards / total) * 100) : 0;
  return (
    <div className="narrow">
      <PageIntro
        kicker="Charts"
        title="Read and unread."
        lede="The bars use the cards on the shelf now. The filed count is the number READ_COUNT last stored."
      />
      <div className="panel">
        <div className="bar-row">
          <div className="bar-label">
            <span>Marked read</span>
            <span>
              {shelf.readCards} ({readWidth}%)
            </span>
          </div>
          <div className="bar" aria-hidden="true">
            <span style={{ width: `${readWidth}%` }} />
          </div>
        </div>
        <div className="bar-row">
          <div className="bar-label">
            <span>Not marked read</span>
            <span>
              {shelf.unreadCards} ({unreadWidth}%)
            </span>
          </div>
          <div className="bar" aria-hidden="true">
            <span style={{ width: `${unreadWidth}%` }} />
          </div>
        </div>
        <p>Filed count: {shelf.filedCount}.</p>
      </div>
    </div>
  );
}
