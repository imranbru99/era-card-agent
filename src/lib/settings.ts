import { PRODUCT } from "./copy";
import { prisma } from "./db";

export async function getSetting(key: string, fallback = "") {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function readEnabled() {
  return (await getSetting("readEnabled", "true")) === "true";
}

export async function publicBrand() {
  const [companyName, supportEmail, deskName, filingOn] = await Promise.all([
    getSetting("companyName", PRODUCT),
    getSetting("supportEmail", "hello@eracard.test"),
    getSetting("deskName", "Sepia desk"),
    readEnabled(),
  ]);
  return { companyName, supportEmail, deskName, readEnabled: filingOn };
}

export async function loadBrand() {
  try {
    return await publicBrand();
  } catch {
    return {
      companyName: PRODUCT,
      supportEmail: "hello@eracard.test",
      deskName: "Sepia desk",
      readEnabled: true,
    };
  }
}
