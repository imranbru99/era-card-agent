import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { formatWhen } from "@/lib/format";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { runReadCount } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function JobsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [actor, query] = await Promise.all([requirePermission("jobs.read"), searchParams]);
  const jobs = await prisma.job.findMany({ orderBy: { createdAt: "desc" }, take: 40 });
  return (
    <div>
      <PageIntro
        kicker="Jobs"
        title="READ_COUNT"
        lede="The button enqueues the count if none is waiting, then runs due work. npm run jobs runs work that is already queued."
      />
      <Flash saved={query.saved} />
      {can(actor, "jobs.process") ? (
        <form action={runReadCount}>
          <button className="btn btn-sepia" type="submit">
            Run READ_COUNT
          </button>
        </form>
      ) : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>When</th>
              <th>Type</th>
              <th>Status</th>
              <th>Result</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id}>
                <td>
                  <Link href={`/admin/jobs/${job.id}`}>{formatWhen(job.createdAt)}</Link>
                </td>
                <td>{job.type}</td>
                <td>{job.status}</td>
                <td>{job.result || job.lastError || "Waiting"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
