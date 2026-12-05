import { notFound } from "next/navigation";
import { CardPanel } from "@/components/card-panel";
import { getCard } from "@/lib/shelf";
import { requireStaff } from "@/server/session";

export default async function AdminCardPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const [{ id }, query, user] = await Promise.all([params, searchParams, requireStaff()]);
  const card = await getCard(id);
  if (!card) notFound();
  return <CardPanel card={card} user={user} returnTo="admin" saved={query.saved} error={query.error} />;
}
