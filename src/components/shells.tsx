import Link from "next/link";
import { headers } from "next/headers";
import { logout } from "@/server/auth-actions";
import { can } from "@/lib/permissions";
import type { SessionUser } from "@/lib/types";
import { ThemeToggle } from "./theme-toggle";

type Brand = { companyName: string; supportEmail: string; deskName: string; readEnabled: boolean };

function Mark() {
  return (
    <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
      <rect x="3" y="4" width="26" height="24" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 22 V10 H16" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="18" y="8" width="8" height="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export async function currentPath() {
  return (await headers()).get("x-pathname") || "";
}

function itemActive(path: string, href: string) {
  if (href === "/admin" || href === "/desk") return path === href;
  return path === href || path.startsWith(`${href}/`);
}

export function SiteHeader({ brand, user, stamp }: { brand: Brand; user: SessionUser | null; stamp: number | null }) {
  return (
    <header className="site-header">
      <Link className="brand" href="/">
        <Mark />
        {brand.companyName}
      </Link>
      <nav className="nav" aria-label="Public">
        <Link href="/about">About</Link>
        <Link href="/reading">Reading</Link>
        <Link href="/shelf">Shelf</Link>
        <Link href="/year">Year</Link>
        <Link href="/features">Features</Link>
        <Link href="/pricing">Rates</Link>
        <Link href="/blog">Journal</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/contact">Contact</Link>
      </nav>
      <div className="header-end">
        {stamp ? <span className="year-stamp">{stamp}</span> : null}
        <ThemeToggle />
        {user ? (
          <>
            <Link className="btn btn-line" href={user.role === "USER" ? "/desk" : "/admin"}>
              {user.role === "USER" ? "Desk" : "Office"}
            </Link>
            <form action={logout}>
              <button className="btn btn-ghost" type="submit">
                Sign out
              </button>
            </form>
          </>
        ) : (
          <Link className="btn btn-sepia" href="/login">
            Sign in
          </Link>
        )}
      </div>
    </header>
  );
}

export function SiteFooter({ brand }: { brand: Brand }) {
  return (
    <footer className="site-footer">
      <strong>{brand.companyName}</strong>
      <p>
        Sepia paper, with a year in the corner. {brand.deskName}. Support: {brand.supportEmail}. readEnabled is{" "}
        {brand.readEnabled ? "on" : "off"}.
      </p>
      <nav className="nav" aria-label="Footer">
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/accessibility">Accessibility</Link>
        <Link href="/count">Filed count</Link>
        <Link href="/server-error">If a page fails</Link>
        <Link href="/register">Open a learner desk</Link>
      </nav>
    </footer>
  );
}

export async function DeskNav({ user }: { user: SessionUser }) {
  const path = await currentPath();
  const links = [
    ["/desk", "Desk"],
    ["/desk/cards", "Cards"],
    ["/desk/count", "Filed count"],
    ["/desk/guide", "Guide"],
    ["/desk/export", "CSV"],
    ["/desk/notifications", "Notices"],
    ["/desk/profile", "Profile"],
  ];
  return (
    <aside className="side">
      <Link className="brand" href="/desk">
        <Mark />
        Desk
      </Link>
      <p className="muted">
        {user.name}
        <br />
        {user.role === "USER" ? "Learner" : user.role === "STAFF" ? "Staff" : "Admin"}
      </p>
      <nav aria-label="Desk">
        {links.map(([href, label]) => (
          <Link key={href} className={itemActive(path, href) ? "nav-link active" : "nav-link"} href={href}>
            {label}
          </Link>
        ))}
        {can(user, "cards.write") ? (
          <Link className={itemActive(path, "/desk/cards/new") ? "nav-link active" : "nav-link"} href="/desk/cards/new">
            Write a card
          </Link>
        ) : null}
        {user.role !== "USER" ? (
          <Link className="nav-link" href="/admin">
            Office
          </Link>
        ) : null}
      </nav>
      <div className="cluster" style={{ marginTop: "1rem" }}>
        <ThemeToggle />
        <form action={logout}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}

export async function AdminNav({ user, brand }: { user: SessionUser; brand: Brand }) {
  const path = await currentPath();
  const links = [
    ["/admin", "Overview"],
    ["/admin/cards", "Cards"],
    ["/admin/charts", "Charts"],
    ["/admin/users", "Accounts"],
    ["/admin/roles", "Roles"],
    ["/admin/permissions", "Permissions"],
    ["/admin/jobs", "Jobs"],
    ["/admin/settings", "Settings"],
    ["/admin/audit", "Audit"],
    ["/admin/blog", "Journal"],
    ["/admin/contacts", "Messages"],
    ["/admin/testimonials", "Quotes"],
    ["/admin/pricing", "Rates"],
    ["/admin/media", "Paper"],
    ["/admin/notifications", "Notices"],
    ["/admin/export", "CSV"],
  ];
  return (
    <aside className="side">
      <Link className="brand" href="/admin">
        <Mark />
        {brand.companyName}
      </Link>
      <p className="muted">
        {user.name}
        <br />
        {user.role}
      </p>
      <nav aria-label="Office">
        {links.map(([href, label]) => (
          <Link key={href} className={itemActive(path, href) ? "nav-link active" : "nav-link"} href={href}>
            {label}
          </Link>
        ))}
        <Link className="nav-link" href="/desk">
          Desk
        </Link>
      </nav>
      <div className="cluster" style={{ marginTop: "1rem" }}>
        <ThemeToggle />
        <form action={logout}>
          <button className="btn btn-ghost" type="submit">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
