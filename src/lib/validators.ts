export function cleanText(value: FormDataEntryValue | null, max: number) {
  return String(value || "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function cleanMultiline(value: FormDataEntryValue | null, max: number) {
  return String(value || "")
    .replace(/\r\n/g, "\n")
    .trim()
    .slice(0, max);
}

export function cleanEmail(value: FormDataEntryValue | null) {
  return String(value || "")
    .trim()
    .toLowerCase()
    .slice(0, 120);
}

export function validEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function cleanYear(value: FormDataEntryValue | null) {
  const raw = String(value || "").trim();
  if (!/^\d{1,4}$/.test(raw)) return null;
  const year = Number(raw);
  const max = new Date().getFullYear();
  if (!Number.isInteger(year) || year < 1 || year > max) return null;
  return year;
}

export function cleanSentence(value: FormDataEntryValue | null) {
  const text = String(value || "")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length < 8 || text.length > 140) return "";
  if (!text.endsWith(".")) return "";
  if ((text.match(/\./g) || []).length !== 1) return "";
  if (!/[A-Za-z]/.test(text)) return "";
  return text;
}

export function safeNextPath(value: string | undefined | null) {
  if (!value || !value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/desk";
  if (value.includes("//") || value.includes("://")) return "/desk";
  if (value.startsWith("/login") || value.startsWith("/register")) return "/desk";
  return value.slice(0, 200);
}

export function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}
