import { Flash, PageIntro } from "@/components/bits";
import { prisma } from "@/lib/db";
import { deleteTestimonial, saveTestimonial } from "@/server/content-actions";
import { requirePermission } from "@/server/session";

export default async function TestimonialsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  const [, query] = await Promise.all([requirePermission("content.write"), searchParams]);
  const quotes = await prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } });
  return (
    <div>
      <PageIntro kicker="Quotes" title="Lines about the desk." lede="Keep these about the product. Do not put a false historical claim in a quote." />
      <Flash saved={query.saved} error={query.error} />
      {quotes.map((quote) => (
        <form action={saveTestimonial} className="panel fields" key={quote.id} style={{ marginBottom: "0.8rem" }}>
          <input type="hidden" name="id" value={quote.id} />
          <label>
            Name
            <input name="name" defaultValue={quote.name} />
          </label>
          <label>
            Role
            <input name="role" defaultValue={quote.role} />
          </label>
          <label>
            Quote
            <textarea name="quote" defaultValue={quote.quote} />
          </label>
          <label>
            Order
            <input name="sortOrder" defaultValue={quote.sortOrder} />
          </label>
          <label className="check">
            <input type="checkbox" name="published" defaultChecked={quote.published} />
            Published
          </label>
          <button className="btn btn-sepia" type="submit">
            Save quote
          </button>
        </form>
      ))}
      {quotes.map((quote) => (
        <form action={deleteTestimonial} key={`del-${quote.id}`}>
          <input type="hidden" name="id" value={quote.id} />
          <button className="btn btn-danger" type="submit">
            Remove {quote.name}
          </button>
        </form>
      ))}
      <h2>Add a quote</h2>
      <form action={saveTestimonial} className="fields">
        <label>
          Name
          <input name="name" required />
        </label>
        <label>
          Role
          <input name="role" required />
        </label>
        <label>
          Quote
          <textarea name="quote" required />
        </label>
        <label>
          Order
          <input name="sortOrder" defaultValue={quotes.length + 1} />
        </label>
        <label className="check">
          <input type="checkbox" name="published" defaultChecked />
          Published
        </label>
        <button className="btn btn-line" type="submit">
          Add quote
        </button>
      </form>
    </div>
  );
}
