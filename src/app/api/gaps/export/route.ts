import { sittingScope } from "@/lib/access";
import { toCsv } from "@/lib/csv";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";

export async function GET() {
  const user = await requireUser();
  const rows = await prisma.weekGap.findMany({
    where: sittingScope(user),
    include: { owner: { select: { name: true, email: true } } },
    orderBy: [{ weekStart: "asc" }, { owner: { name: "asc" } }],
  });
  const csv = toCsv(
    ["week", "target", "sum", "sittings", "filed_line", "player", "email"],
    rows.map((row) => [
      row.weekStart,
      row.targetMinutes,
      row.totalMinutes,
      row.sittingCount,
      row.filedLine,
      row.owner.name,
      row.owner.email,
    ]),
  );
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=\"gaps.csv\"",
    },
  });
}
