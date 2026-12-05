import Link from "next/link";
import { Flash, PageIntro } from "@/components/bits";
import { listCards } from "@/lib/shelf";

export default async function AdminCardsPage({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  const [cards, query] = await Promise.all([listCards(), searchParams]);
  return (
    <div>
      <PageIntro kicker="Cards" title="Every card on the shelf." />
      <Flash saved={query.saved} />
      <p>
        <Link className="btn btn-sepia" href="/admin/cards/new">
          Write a card
        </Link>
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Year</th>
              <th>Sentence</th>
              <th>Read</th>
              <th>Writer</th>
            </tr>
          </thead>
          <tbody>
            {cards.map((card) => (
              <tr key={card.id}>
                <td>{card.year}</td>
                <td>
                  <Link href={`/admin/cards/${card.id}`}>{card.sentence}</Link>
                </td>
                <td>{card.read ? "Yes" : "No"}</td>
                <td>{card.author.name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
