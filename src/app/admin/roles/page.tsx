import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export default async function RolesPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const [, query] = await Promise.all([requireStaff(), searchParams]);
  const roles = await prisma.role.findMany({
    orderBy: { name: "asc" },
    include: { _count: { select: { users: true, permissions: true } } },
  });
  return (
    <div>
      <PageIntro kicker="Roles" title="ADMIN, STAFF, and USER." lede="Staff can read this list. Only an admin can change it." />
      <Flash saved={query.saved} error={query.error} />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Role</th>
              <th>People</th>
              <th>Permissions</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((role) => (
              <tr key={role.id}>
                <td>
                  <Link href={`/admin/roles/${role.id}`}>{role.name}</Link>
                  <div className="muted">{role.description}</div>
                </td>
                <td>{role._count.users}</td>
                <td>{role._count.permissions}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
