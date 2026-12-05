import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "@/components/forms";
import { safeNextPath } from "@/lib/validators";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to the Era Card desk.",
  robots: { index: false, follow: false },
};

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const query = await searchParams;
  const next = safeNextPath(query.next);
  return (
    <div className="wrap narrow section">
      <p className="kicker">Desk</p>
      <h1>Sign in.</h1>
      <p>Learners mark cards read. Admins and staff write the year and the sentence.</p>
      <LoginForm next={next} />
      <p>
        Need a learner desk? <Link href="/register">Register</Link>.
      </p>
    </div>
  );
}
