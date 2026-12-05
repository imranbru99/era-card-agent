import type { Metadata } from "next";
import { AdminNav } from "@/components/shells";
import { loadBrand } from "@/lib/settings";
import { requireStaff } from "@/server/session";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, brand] = await Promise.all([requireStaff(), loadBrand()]);
  return (
    <div className="desk-shell">
      <AdminNav user={user} brand={brand} />
      <div className="desk-main">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
