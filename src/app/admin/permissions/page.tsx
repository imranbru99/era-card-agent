import { PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { requireStaff } from "@/server/session";

export default async function PermissionsPage() {
  await requireStaff();
  const permissions = await prisma.permission.findMany({
    orderBy: { key: "asc" },
    include: { roles: { include: { role: true } } },
  });
  return (
    <div>
      <PageIntro kicker="Permissions" title="What each key allows." />
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Key</th>
              <th>Meaning</th>
              <th>Roles</th>
            </tr>
          </thead>
          <tbody>
            {permissions.map((permission) => (
              <tr key={permission.id}>
                <td>{permission.key}</td>
                <td>
                  {permission.name}
                  <div className="muted">{permission.description}</div>
                </td>
                <td>{permission.roles.map((row) => row.role.name).join(", ") || "Admin only by override"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
