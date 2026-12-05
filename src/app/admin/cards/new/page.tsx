import { PageIntro } from "@/components/bits";
import { CardForm } from "@/components/forms";
import { requirePermission } from "@/server/session";

export default async function AdminNewCardPage() {
  await requirePermission("cards.write");
  return (
    <div className="narrow">
      <PageIntro kicker="Write" title="New card" lede="Enter a year and one true short sentence. Leave the history as it is." />
      <CardForm returnTo="admin" />
    </div>
  );
}
