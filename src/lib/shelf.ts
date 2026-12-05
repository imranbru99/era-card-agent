import { prisma } from "./db";
import { READ_FILE_ID } from "./jobs";
import { readEnabled } from "./settings";

const cardInclude = {
  author: { select: { name: true, email: true } },
  reader: { select: { name: true, email: true } },
} as const;

export async function listCards() {
  return prisma.eraCard.findMany({
    orderBy: [{ year: "asc" }, { sentence: "asc" }],
    include: cardInclude,
  });
}

export async function getCard(id: string) {
  return prisma.eraCard.findUnique({ where: { id }, include: cardInclude });
}

export async function shelfFile() {
  const [file, enabled, readCards, unreadCards] = await Promise.all([
    prisma.readFile.findUnique({ where: { id: READ_FILE_ID } }),
    readEnabled(),
    prisma.eraCard.count({ where: { read: true } }),
    prisma.eraCard.count({ where: { read: false } }),
  ]);
  return {
    file,
    readEnabled: enabled,
    filedCount: file?.readCount ?? 0,
    detail: file?.detail ?? "READ_COUNT has not filed a count yet.",
    readCards,
    unreadCards,
  };
}
