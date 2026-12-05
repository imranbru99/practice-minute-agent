import { prisma } from "./prisma";

export async function getSetting(key: string, fallback: string) {
  const row = await prisma.setting.findUnique({ where: { key } });
  return row?.value ?? fallback;
}

export async function gapEnabled() {
  return (await getSetting("gapEnabled", "true")) === "true";
}

export async function standName() {
  return getSetting("standName", "Walnut practice stand");
}
