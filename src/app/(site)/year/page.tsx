import type { Metadata } from "next";
import { prisma } from "@/lib/db";

export const metadata: Metadata = {
  title: "The year",
  description: "Why Era Card stamps the year in the corner instead of burying it in the sentence.",
};

export default async function YearPage() {
  const years = await prisma.eraCard.findMany({
    select: { year: true },
    distinct: ["year"],
    orderBy: { year: "asc" },
  });
  const max = new Date().getFullYear();
  return (
    <article className="wrap narrow section prose">
      <p className="kicker">Year stamp</p>
      <h1>The year stays in the corner.</h1>
      <p>
        Each card carries its year as a stamp in the upper right, on sepia paper in the light theme and on a darker
        umber sheet when the toggle is set to dark. The sentence does not have to repeat the number.
      </p>
      <p>
        A year must be a whole number from 1 through {max}, the current calendar year. The desk refuses a future year
        so a card cannot pretend an event has already happened. It also refuses a sentence that is not one short line
        ending in a single period.
      </p>
      <p>Years on this shelf: {years.length ? years.map((row) => row.year).join(", ") : "none yet"}.</p>
      <p>
        The header stamp shows the latest year stored on the shelf. It is a label for the paper, not a claim that the
        latest year is the only one that matters.
      </p>
    </article>
  );
}
