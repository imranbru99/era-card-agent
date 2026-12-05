import type { Metadata } from "next";
import Link from "next/link";
import { RegisterForm } from "@/components/forms";

export const metadata: Metadata = {
  title: "Register",
  description: "Open an Era Card learner desk. New accounts can mark a card read and cannot edit roles.",
};

export default function RegisterPage() {
  return (
    <div className="wrap narrow section">
      <p className="kicker">Learner</p>
      <h1>Open a desk.</h1>
      <p>A new account is a learner. You can mark a card read. You cannot write the sentence or open the office.</p>
      <RegisterForm />
      <p>
        Already registered? <Link href="/login">Sign in</Link>.
      </p>
    </div>
  );
}
