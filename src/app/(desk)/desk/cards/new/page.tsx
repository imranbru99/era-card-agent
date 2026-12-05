import { CardForm } from "@/components/forms";
import { PageIntro } from "@/components/bits";
import { can } from "@/lib/permissions";
import { requireUser } from "@/server/session";
import Link from "next/link";

export default async function NewDeskCardPage() {
  const user = await requireUser();
  if (!can(user, "cards.write")) {
    return (
      <div>
        <PageIntro kicker="Write" title="Learners mark cards." lede="Writing a year and a sentence stays with admin and staff." />
        <Link href="/desk/cards">Back to cards</Link>
      </div>
    );
  }
  return (
    <div className="narrow">
      <PageIntro kicker="Write" title="New card" lede="One year. One true short sentence. The desk will not draft it." />
      <CardForm returnTo="desk" />
    </div>
  );
}
