import { NextResponse } from "next/server";
import { cardsCsv } from "@/lib/csv";
import { can } from "@/lib/permissions";
import { listCards } from "@/lib/shelf";
import { getSessionUser } from "@/server/session";

export async function GET() {
  const user = await getSessionUser();
  if (!user) return new NextResponse("Sign in required.", { status: 401 });
  if (!can(user, "cards.read") && !can(user, "export.cards")) {
    return new NextResponse("Forbidden.", { status: 403 });
  }
  const rows = await listCards();
  const detailed = can(user, "export.cards");
  const csv = cardsCsv(rows, detailed);
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="era-cards.csv"',
    },
  });
}
