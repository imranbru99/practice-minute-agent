"use server";

import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { canManage } from "@/lib/access";
import { go, text } from "@/lib/form";
import { refileWeeks } from "@/lib/jobs";
import { currentWeekStart, parseTarget } from "@/lib/practice";

export async function saveTarget(formData: FormData) {
  const actor = await requireUser();
  const requestedId = text(formData.get("userId"));
  const back = requestedId && canManage(actor.role) ? "/admin/targets" : "/desk/target";
  const ownerId = canManage(actor.role) && requestedId ? requestedId : actor.id;
  if (!canManage(actor.role) && requestedId && requestedId !== actor.id) {
    go("/desk/target", "error", "You can change only your own weekly target.");
  }
  const parsed = parseTarget(text(formData.get("weeklyTarget")));
  if (!parsed.ok) go(back, "error", parsed.error);
  const owner = await prisma.user.findUnique({ where: { id: ownerId } });
  if (!owner) go(back, "error", "That person was not found.");
  await prisma.user.update({
    where: { id: owner.id },
    data: { weeklyTarget: parsed.value },
  });
  const weeks = await prisma.sitting.findMany({
    where: { ownerId: owner.id },
    select: { weekStart: true },
    distinct: ["weekStart"],
  });
  const weekStarts = weeks.map((row) => row.weekStart);
  if (!weekStarts.includes(currentWeekStart())) weekStarts.push(currentWeekStart());
  await writeAudit({
    userId: actor.id,
    action: "target.update",
    entityType: "User",
    entityId: owner.id,
    meta: { weeklyTarget: parsed.value, previous: owner.weeklyTarget },
  });
  await refileWeeks(owner.id, weekStarts, actor.id);
  go(back, "notice", `Weekly target for ${owner.name} is ${parsed.value} minutes.`);
}
