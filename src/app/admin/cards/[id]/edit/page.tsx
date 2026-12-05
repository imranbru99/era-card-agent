import { notFound } from "next/navigation";
import { PageIntro } from "@/components/bits";
import { CardForm } from "@/components/forms";
import { getCard } from "@/lib/shelf";
import { requirePermission } from "@/server/session";

export default async function AdminEditCardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  await requirePermission("cards.write");
  const card = await getCard(id);
  if (!card) notFound();
  return (
    <div className="narrow">
      <PageIntro kicker="Edit" title={String(card.year)} lede="Keep the sentence true and short." />
      <CardForm card={card} returnTo="admin" />
    </div>
  );
}
