function cell(value: string) {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function cardsCsv(
  rows: Array<{
    year: number;
    sentence: string;
    read: boolean;
    note: string;
    markedAt: Date | null;
    author?: { name: string; email?: string };
    reader?: { name: string; email?: string } | null;
  }>,
  detailed: boolean,
) {
  const header = detailed
    ? ["year", "sentence", "read", "note", "marked_at", "author", "author_email", "reader", "reader_email"]
    : ["year", "sentence", "read", "marked_at"];
  const lines = [
    header,
    ...rows.map((row) => {
      const marked = row.markedAt ? row.markedAt.toISOString() : "";
      if (!detailed) {
        return [String(row.year), row.sentence, row.read ? "yes" : "no", marked];
      }
      return [
        String(row.year),
        row.sentence,
        row.read ? "yes" : "no",
        row.note,
        marked,
        row.author?.name || "",
        row.author?.email || "",
        row.reader?.name || "",
        row.reader?.email || "",
      ];
    }),
  ];
  return `${lines.map((line) => line.map(cell).join(",")).join("\n")}\n`;
}
