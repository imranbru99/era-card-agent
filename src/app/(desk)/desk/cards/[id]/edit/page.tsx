import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { CardForm } from "@/components/forms";
import { can } from "@/lib/permissions";
import { getCard } from "@/lib/shelf";
import { requireUser } from "@/server/session";

export default async function EditDeskCardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [user, card] = await Promise.all([requireUser(), getCard(id)]);
  if (!card) notFound();
  if (!can(user, "cards.write")) {
    return (
      <div>
        <PageIntro kicker="Edit" title="The sentence stays." lede="Learners mark a card read. They do not rewrite it." />
        <Link href={`/desk/cards/${card.id}`}>Back to the card</Link>
      </div>
    );
  }
  return (
    <div className="narrow">
      <PageIntro kicker="Edit" title={`${card.year}`} lede="Correct the year or the sentence if the card is wrong. Do not invent a new event to fill space." />
      <CardForm card={card} returnTo="desk" />
    </div>
  );
}
