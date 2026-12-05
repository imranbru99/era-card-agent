import type { Metadata } from "next";
import { ContactForm } from "@/components/forms";
import { loadBrand } from "@/lib/settings";

export const metadata: Metadata = {
  title: "Contact",
  description: "Leave a note for the Era Card desk. The form stores the message on this install and does not send email.",
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const query = await searchParams;
  const brand = await loadBrand();
  return (
    <div className="wrap narrow section">
      <p className="kicker">Contact</p>
      <h1>Write to {brand.deskName}.</h1>
      <p>
        The note is saved for an admin to read. Era Card does not send email. You can also reach Imran Ahmed at
        me@imrandev.bd.
      </p>
      <p className="muted">Listed support address for this install: {brand.supportEmail}.</p>
      {query.saved ? <p className="note-ok">The note is on the desk.</p> : null}
      <ContactForm />
    </div>
  );
}
