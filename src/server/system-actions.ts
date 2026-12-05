"use server";

import { prisma } from "@/lib/prisma";
import { requireStaff } from "@/lib/session";
import { writeAudit } from "@/lib/audit";
import { enqueuePracticeGap, processPendingJobs } from "@/lib/jobs";
import { currentWeekStart } from "@/lib/practice";
import { go, text } from "@/lib/form";

export async function runQueuedJobs() {
  const user = await requireStaff();
  const summary = await processPendingJobs();
  await writeAudit({
    userId: user.id,
    action: "job.run",
    entityType: "Job",
    meta: { processed: summary.processed },
  });
  if (summary.processed === 0) go("/admin/jobs", "notice", "No pending jobs.");
  const detail = summary.jobs.map((job) => `${job.status} ${job.type}: ${job.detail}`).join(" ");
  go("/admin/jobs", "notice", detail || `Processed ${summary.processed} job(s).`);
}

export async function queueCurrentWeek() {
  const user = await requireStaff();
  const weekStart = currentWeekStart();
  const people = await prisma.user.findMany({ select: { id: true } });
  let queued = 0;
  for (const person of people) {
    const job = await enqueuePracticeGap(person.id, weekStart, user.id);
    if (job) queued += 1;
  }
  const summary = await processPendingJobs();
  await writeAudit({
    userId: user.id,
    action: "job.queue_week",
    entityType: "Job",
    meta: { weekStart, queued, processed: summary.processed },
  });
  go(
    "/admin/jobs",
    "notice",
    `Queued ${queued} PRACTICE_GAP job${queued === 1 ? "" : "s"} for the week of ${weekStart} and processed ${summary.processed}.`,
  );
}

export async function saveSettings(formData: FormData) {
  const actor = await requireStaff();
  if (actor.role !== "ADMIN") go("/admin/settings", "error", "Staff cannot change install settings.");
  const name = text(formData.get("standName")).slice(0, 80) || "Walnut practice stand";
  const enabled = formData.get("gapEnabled") === "on" ? "true" : "false";
  await prisma.setting.upsert({
    where: { key: "standName" },
    create: { key: "standName", value: name },
    update: { value: name },
  });
  await prisma.setting.upsert({
    where: { key: "gapEnabled" },
    create: { key: "gapEnabled", value: enabled },
    update: { value: enabled },
  });
  await writeAudit({
    userId: actor.id,
    action: "settings.update",
    entityType: "Setting",
    entityId: "gapEnabled",
    meta: { gapEnabled: enabled, standName: name },
  });
  go("/admin/settings", "notice", `gapEnabled is ${enabled === "true" ? "on" : "off"}.`);
}
