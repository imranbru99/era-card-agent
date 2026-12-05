import type { Metadata } from "next";
import { DeskNav } from "@/components/shells";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { robots: { index: false, follow: false } };

export default async function DeskLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="desk-shell">
      <DeskNav user={user} />
      <div className="desk-main">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <main id="main">{children}</main>
      </div>
    </div>
  );
}
