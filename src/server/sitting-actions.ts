"use server";

import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { canManage, canTouchSitting } from "@/lib/access";
import { go, text } from "@/lib/form";
import { refileWeeks } from "@/lib/jobs";
import { mondayOf, parseDay, parseInstrument, parseMinutes, parsePiece } from "@/lib/practice";

async function ownersOrNull(actorRole: string) {
  if (actorRole !== "ADMIN" && actorRole !== "STAFF") return null;
  return prisma.user.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true, email: true },
  });
}

export async function loadSittingForm(id?: string) {
  const actor = await requireUser();
  const owners = await ownersOrNull(actor.role);
  if (!id) return { actor, owners, sitting: null };
  const sitting = await prisma.sitting.findUnique({ where: { id } });
  if (!sitting) notFound();
  if (!canTouchSitting(actor, sitting.ownerId)) redirect("/forbidden");
  return { actor, owners, sitting };
}

function readSitting(formData: FormData, back: string) {
  const instrument = parseInstrument(text(formData.get("instrument")));
  const pieceTitle = parsePiece(text(formData.get("pieceTitle")));
  const minutes = parseMinutes(text(formData.get("minutes")));
  const loggedOn = parseDay(text(formData.get("loggedOn")));
  if (!instrument.ok) go(back, "error", instrument.error);
  if (!pieceTitle.ok) go(back, "error", pieceTitle.error);
  if (!minutes.ok) go(back, "error", minutes.error);
  if (!loggedOn) go(back, "error", "Choose a real calendar date.");
  return {
    instrument: instrument.value,
    pieceTitle: pieceTitle.value,
    minutes: minutes.value,
    loggedOn,
    weekStart: mondayOf(loggedOn),
  };
}

async function ownerFor(
  actor: { id: string; role: "ADMIN" | "STAFF" | "USER" },
  formData: FormData,
  back: string,
) {
  if (!canManage(actor.role)) return actor.id;
  const requested = text(formData.get("ownerId")) || actor.id;
  const owner = await prisma.user.findUnique({ where: { id: requested }, select: { id: true } });
  if (!owner) go(back, "error", "Choose a person who is on this stand.");
  return owner.id;
}

export async function createSitting(formData: FormData) {
  const actor = await requireUser();
  const back = "/desk/sittings/new";
  const fields = readSitting(formData, back);
  const ownerId = await ownerFor(actor, formData, back);
  const sitting = await prisma.sitting.create({
    data: { ...fields, ownerId },
  });
  await writeAudit({
    userId: actor.id,
    action: "sitting.create",
    entityType: "Sitting",
    entityId: sitting.id,
    meta: {
      instrument: fields.instrument,
      pieceTitle: fields.pieceTitle,
      minutes: fields.minutes,
      weekStart: fields.weekStart,
    },
  });
  await refileWeeks(ownerId, [fields.weekStart], actor.id);
  go("/desk/sittings", "notice", `Logged ${fields.pieceTitle} on ${fields.instrument} for ${fields.minutes} minutes.`);
}

export async function updateSitting(formData: FormData) {
  const actor = await requireUser();
  const id = text(formData.get("id"));
  const back = `/desk/sittings/${id}/edit`;
  const existing = await prisma.sitting.findUnique({ where: { id } });
  if (!existing) go("/desk/sittings", "error", "That sitting was not found.");
  if (!canTouchSitting(actor, existing.ownerId)) go("/forbidden", "error", "You cannot edit that sitting.");
  const fields = readSitting(formData, back);
  const ownerId = canManage(actor.role) ? await ownerFor(actor, formData, back) : existing.ownerId;
  await prisma.sitting.update({
    where: { id },
    data: { ...fields, ownerId },
  });
  await writeAudit({
    userId: actor.id,
    action: "sitting.update",
    entityType: "Sitting",
    entityId: id,
    meta: { weekStart: fields.weekStart, previousWeek: existing.weekStart },
  });
  const weeks = [fields.weekStart, existing.weekStart];
  await refileWeeks(ownerId, weeks, actor.id);
  if (ownerId !== existing.ownerId) {
    await refileWeeks(existing.ownerId, [existing.weekStart], actor.id);
  }
  go(`/desk/sittings/${id}`, "notice", "Sitting saved. PRACTICE_GAP filed the week again.");
}

export async function deleteSitting(formData: FormData) {
  const actor = await requireUser();
  const id = text(formData.get("id"));
  const existing = await prisma.sitting.findUnique({ where: { id } });
  if (!existing) go("/desk/sittings", "error", "That sitting was not found.");
  if (!canTouchSitting(actor, existing.ownerId)) go("/forbidden", "error", "You cannot delete that sitting.");
  if (text(formData.get("confirm")) !== "yes") {
    go(`/desk/sittings/${id}`, "error", "Confirm the delete before the sitting is removed.");
  }
  await prisma.sitting.delete({ where: { id } });
  await writeAudit({
    userId: actor.id,
    action: "sitting.delete",
    entityType: "Sitting",
    entityId: id,
    meta: { pieceTitle: existing.pieceTitle, weekStart: existing.weekStart },
  });
  await refileWeeks(existing.ownerId, [existing.weekStart], actor.id);
  go("/desk/sittings", "notice", "Sitting removed. PRACTICE_GAP filed the week again.");
}
