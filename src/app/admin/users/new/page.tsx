import { PageIntro } from "@/components/bits";
import { UserForm } from "@/components/forms";
import { prisma } from "@/lib/db";
import { requirePermission } from "@/server/session";

export default async function NewUserPage() {
  const actor = await requirePermission("users.write");
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return (
    <div className="narrow">
      <PageIntro kicker="Accounts" title="New account" lede="Staff can add a learner. Only an admin can assign another role." />
      <UserForm roles={roles} actorRole={actor.role} />
    </div>
  );
}
