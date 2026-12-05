import Link from "next/link";
import { CountBlock, EraFace } from "@/components/bits";
import { can } from "@/lib/permissions";
import { listCards, shelfFile } from "@/lib/shelf";
import { requireUser } from "@/server/session";

export default async function DeskHome() {
  const user = await requireUser();
  const [cards, shelf] = await Promise.all([listCards(), shelfFile()]);
  return (
    <div>
      <p className="kicker">{user.desk}</p>
      <h1>Good day, {user.name}.</h1>
      <p className="lede">
        {user.role === "USER"
          ? "Mark a card read when you have read the sentence. The year stays in the corner."
          : "Write a year and one true sentence, or run READ_COUNT from the office when the queue is waiting."}
      </p>
      <div className="grid-2">
        <CountBlock count={shelf.filedCount} label={shelf.detail} />
        <div className="panel">
          <h2>readEnabled</h2>
          <p>{shelf.readEnabled ? "On. The next READ_COUNT can file." : "Off. The next READ_COUNT will skip."}</p>
          <p className="cluster">
            <Link className="btn btn-sepia" href="/desk/cards">
              Cards
            </Link>
            {can(user, "cards.write") ? (
              <Link className="btn btn-line" href="/desk/cards/new">
                Write a card
              </Link>
            ) : null}
          </p>
        </div>
      </div>
      <div className="grid-3" style={{ marginTop: "1rem" }}>
        {cards.map((card) => (
          <EraFace key={card.id} year={card.year} sentence={card.sentence} read={card.read} href={`/desk/cards/${card.id}`} />
        ))}
      </div>
    </div>
  );
}
