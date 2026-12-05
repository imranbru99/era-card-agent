import { notFound } from "next/navigation";
import { Flash, PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { can } from "@/lib/permissions";
import { deleteUser } from "@/server/admin-actions";
import { requirePermission } from "@/server/session";

export default async function UserDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { id } = await params;
  const [actor, query] = await Promise.all([requirePermission("users.read"), searchParams]);
  const [user, roles] = await Promise.all([
    prisma.user.findUnique({ where: { id }, include: { role: true } }),
    prisma.role.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!user) notFound();
  return (
    <div className="narrow">
      <PageIntro kicker={user.role.name} title={user.name} lede={user.email} />
      <Flash saved={query.saved} error={query.error} />
      {can(actor, "users.write") ? (
        <UserForm
          actorRole={actor.role}
          roles={roles}
          user={{
            id: user.id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            title: user.title,
            desk: user.desk,
            roleId: user.roleId,
            active: user.active,
            notifyOnFile: user.notifyOnFile,
          }}
        />
      ) : (
        <p>
          {user.title || "No title"} · {user.desk}
        </p>
      )}
      {actor.role === "ADMIN" ? (
        <form action={deleteUser} className="panel fields" style={{ marginTop: "1rem" }}>
          <h2>Delete account</h2>
          <p>Staff cannot use this action. Cards this person wrote must be removed first.</p>
          <input type="hidden" name="id" value={user.id} />
          <label className="check">
            <input type="checkbox" name="confirm" />
            Delete {user.email}
          </label>
          <button className="btn btn-danger" type="submit">
            Delete account
          </button>
        </form>
      ) : (
        <p className="note-wait">Staff accounts cannot delete users.</p>
      )}
    </div>
  );
}
