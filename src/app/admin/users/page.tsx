import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { requirePermission } from "@/server/session";

export default async function UsersPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const [actor, query] = await Promise.all([requirePermission("users.read"), searchParams]);
  const users = await prisma.user.findMany({
    orderBy: { name: "asc" },
    include: { role: true },
  });
  return (
    <div>
      <PageIntro kicker="Accounts" title="People on the desk." />
      <Flash saved={query.saved} error={query.error} />
      {can(actor, "users.write") ? (
        <p>
          <Link className="btn btn-sepia" href="/admin/users/new">
            New account
          </Link>
        </p>
      ) : null}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Active</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>
                  <Link href={`/admin/users/${user.id}`}>{user.name}</Link>
                </td>
                <td>{user.email}</td>
                <td>{user.role.name}</td>
                <td>{user.active ? "Yes" : "No"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
