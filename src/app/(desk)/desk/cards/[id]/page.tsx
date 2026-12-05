import { notFound } from "next/navigation";
import { CardPanel } from "@/components/card-panel";
import { getCard } from "@/lib/shelf";
import { requireUser } from "@/server/session";

export default async function DeskCardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const [{ id }, query, user] = await Promise.all([params, searchParams, requireUser()]);
  const card = await getCard(id);
  if (!card) notFound();
  return <CardPanel card={card} user={user} returnTo="desk" saved={query.saved} error={query.error} />;
}
