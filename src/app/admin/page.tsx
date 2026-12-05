import Link from "next/link";
import { CountBlock, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { shelfFile } from "@/lib/shelf";
import { runReadCount } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export default async function AdminHome() {
  await requireStaff();
  const [shelf, users, pending] = await Promise.all([
    shelfFile(),
    prisma.user.count(),
    prisma.job.count({ where: { status: "pending", type: "READ_COUNT" } }),
  ]);
  return (
    <div>
      <PageIntro
        kicker="Office"
        title="The shelf at a glance."
        lede="The filed count is the number READ_COUNT last wrote for cards marked read."
      />
      <div className="grid-3">
        <CountBlock count={shelf.filedCount} label={shelf.detail} />
        <div className="panel">
          <h2>Marks</h2>
          <p>Read {shelf.readCards}</p>
          <p>Unread {shelf.unreadCards}</p>
          <p>readEnabled is {shelf.readEnabled ? "on" : "off"}.</p>
        </div>
        <div className="panel">
          <h2>Queue</h2>
          <p>{pending} READ_COUNT job{pending === 1 ? "" : "s"} waiting.</p>
          <p>{users} accounts on this install.</p>
          <form action={runReadCount}>
            <button className="btn btn-sepia" type="submit">
              Run READ_COUNT
            </button>
          </form>
        </div>
      </div>
      <p className="cluster" style={{ marginTop: "1rem" }}>
        <Link className="btn btn-line" href="/admin/cards">
          Cards
        </Link>
        <Link className="btn btn-line" href="/admin/jobs">
          Jobs
        </Link>
        <Link className="btn btn-line" href="/admin/charts">
          Charts
        </Link>
      </p>
    </div>
  );
}
