import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Forbidden",
  description: "This desk is closed to the signed-in role.",
  robots: { index: false, follow: false },
};

export default function ForbiddenPage() {
  return (
    <div className="wrap section">
      <p className="kicker">Closed</p>
      <h1>This page is not open to your role.</h1>
      <p>
        Learners mark a card read from the desk. The office, role edits, and user deletion stay with staff and admin
        accounts, and staff still cannot delete a user or edit a role.
      </p>
      <p className="cluster">
        <Link className="btn btn-sepia" href="/desk">
          Back to the desk
        </Link>
        <Link className="btn btn-line" href="/">
          Home
        </Link>
      </p>
    </div>
  );
}
