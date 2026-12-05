export const PRODUCT = "Era Card";

export const BLURB =
  "Era Card keeps one true short sentence with a year in the corner. A learner marks a card read. READ_COUNT files how many cards are marked read.";

export const SEED_SENTENCES = [
  { year: 1969, sentence: "People landed on the Moon.", read: true },
  { year: 1955, sentence: "The Montgomery bus boycott began.", read: true },
  { year: 1989, sentence: "The Berlin Wall opened.", read: false },
] as const;
