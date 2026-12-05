import { sittingScope } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function GET() {
  const user = await requireUser();
  const rows = await prisma.sitting.findMany({
    where: sittingScope(user),
    include: { owner: { select: { name: true, email: true } } },
    orderBy: [{ loggedOn: "asc" }, { createdAt: "asc" }],
  });
  const csv = toCsv(
    ["date", "week", "instrument", "piece", "minutes", "player", "email"],
    rows.map((row) => [
      row.loggedOn,
      row.weekStart,
      row.instrument,
      row.pieceTitle,
      row.minutes,
      row.owner.name,
      row.owner.email,
    ]),
  );
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"sittings.csv\"",
    },
  });
}
