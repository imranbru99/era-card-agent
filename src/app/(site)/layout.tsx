import { SiteFooter, SiteHeader } from "@/components/shells";
import { prisma } from "@/lib/db";
import { loadBrand } from "@/lib/settings";
import { getSessionUser } from "@/server/session";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const [brand, user] = await Promise.all([loadBrand(), getSessionUser()]);
  let stamp: number | null = null;
  try {
    const latest = await prisma.eraCard.findFirst({ orderBy: { year: "desc" }, select: { year: true } });
    stamp = latest?.year ?? null;
  } catch {
    stamp = null;
  }
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader brand={brand} user={user} stamp={stamp} />
      <main id="main">{children}</main>
      <SiteFooter brand={brand} />
    </>
  );
}
