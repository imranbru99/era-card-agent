import { PageIntro } from "@/components/bits";
import { requirePermission } from "@/server/session";

export default async function AdminExportPage() {
  await requirePermission("export.cards");
  return (
    <div className="narrow">
      <PageIntro
        kicker="CSV"
        title="Export the shelf."
        lede="The office file includes year, sentence, read mark, desk note, writer, and reader."
      />
      <a className="btn btn-sepia" href="/api/cards/export">
        Download era-cards.csv
      </a>
    </div>
  );
}
