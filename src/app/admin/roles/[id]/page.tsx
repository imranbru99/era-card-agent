import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { saveRole } from "@/server/admin-actions";
import { requireStaff } from "@/server/session";

export default async function RoleDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const [actor, query] = await Promise.all([requireStaff(), searchParams]);
  const [role, permissions] = await Promise.all([
    prisma.role.findUnique({
      where: { id },
      include: { permissions: true },
    }),
    prisma.permission.findMany({ orderBy: { key: "asc" } }),
  ]);
  if (!role) notFound();
  const selected = new Set(role.permissions.map((row) => row.permissionId));
  return (
    <div className="narrow">
      <PageIntro kicker="Role" title={role.name} lede={role.description} />
      <Flash saved={query.saved} error={query.error} />
      {actor.role === "ADMIN" ? (
        <form action={saveRole} className="fields">
          <input type="hidden" name="id" value={role.id} />
          <label>
            Description
            <textarea name="description" defaultValue={role.description} />
          </label>
          {permissions.map((permission) => (
            <label className="check" key={permission.id}>
              <input type="checkbox" name="permissionId" value={permission.id} defaultChecked={selected.has(permission.id)} />
              <span>
                {permission.name}
                <span className="muted"> · {permission.key}</span>
              </span>
            </label>
          ))}
          <button className="btn btn-sepia" type="submit">
            Save role
          </button>
        </form>
      ) : (
        <div>
          <p className="note-wait">Staff accounts cannot edit roles.</p>
          <ul className="list">
            {permissions
              .filter((permission) => selected.has(permission.id))
              .map((permission) => (
                <li key={permission.id}>
                  {permission.name} ({permission.key})
                </li>
              ))}
          </ul>
        </div>
      )}
    </div>
  );
}
