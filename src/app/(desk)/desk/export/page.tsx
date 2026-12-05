import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";

export default async function DeskExportPage() {
  const user = await requireUser();
  const detailed = can(user, "export.cards");
  return (
    <div className="narrow">
      <PageIntro
        kicker="CSV"
        title="Download the shelf."
        lede={
          detailed
            ? "This file includes the year, the sentence, the read mark, the desk note, and the writer and reader."
            : "This file includes the year, the sentence, the read mark, and the time it was marked."
        }
      />
      <a className="btn btn-sepia" href="/api/cards/export">
        Download era-cards.csv
      </a>
    </div>
  );
}
