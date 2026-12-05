import { Flash, PageIntro } from "@/components/bits";
import { PasswordForm, ProfileForm } from "@/components/forms";
import { requireUser } from "@/server/session";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [user, query] = await Promise.all([requireUser(), searchParams]);
  return (
    <div className="grid-2">
      <section>
        <PageIntro kicker="Profile" title="Your desk" lede={`${user.email} · ${user.role}`} />
        <Flash saved={query.saved} />
        <ProfileForm user={user} />
      </section>
      <section className="panel">
        <h2>Password</h2>
        <PasswordForm />
      </section>
    </div>
  );
}
