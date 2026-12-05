import { writeAudit } from "./audit";
import { prisma } from "./prisma";
import { gapEnabled } from "./settings";
import { PRACTICE_GAP, gapLine, mondayOf, parseDay, sumMinutes } from "./practice";

export type GapPayload = { userId?: string; weekStart?: string };

export function parseGapPayload(payload: string): GapPayload {
  try {
    const parsed = JSON.parse(payload) as GapPayload;
    return {
      userId: typeof parsed.userId === "string" ? parsed.userId : undefined,
      weekStart: typeof parsed.weekStart === "string" ? parsed.weekStart : undefined,
    };
  } catch {
    return {};
  }
}

export async function filePracticeGap(userId: string, weekStart: string, actorId: string | null) {
  const person = await prisma.user.findUnique({
    where: { id: userId },
    select: { id: true, name: true, email: true, weeklyTarget: true },
  });
  if (!person) throw new Error("That person is no longer on this stand.");
  if (!parseDay(weekStart) || mondayOf(weekStart) !== weekStart) {
    throw new Error("PRACTICE_GAP weekStart must be a Monday in YYYY-MM-DD.");
  }

  const sittings = await prisma.sitting.findMany({
    where: { ownerId: userId, weekStart },
    orderBy: [{ loggedOn: "asc" }, { createdAt: "asc" }],
  });
  const totalMinutes = sumMinutes(sittings);
  const enabled = await gapEnabled();

  if (!enabled) {
    await writeAudit({
      userId: actorId,
      action: "gap.skip",
      entityType: "User",
      entityId: person.id,
      meta: { weekStart, reason: "gapEnabled" },
    });
    return `Skipped ${sittings.length} sitting${sittings.length === 1 ? "" : "s"} for ${person.name} in the week of ${weekStart} because gapEnabled is off. The filed line was left unchanged.`;
  }

  if (sittings.length === 0) {
    await prisma.weekGap.deleteMany({ where: { ownerId: userId, weekStart } });
    await writeAudit({
      userId: actorId,
      action: "gap.clear",
      entityType: "WeekGap",
      entityId: "",
      meta: { weekStart, email: person.email },
    });
    return `No sittings remain in the week of ${weekStart} for ${person.name}. Any filed line for that week was removed.`;
  }

  const filedLine = gapLine(totalMinutes, person.weeklyTarget);
  const filed = await prisma.weekGap.upsert({
    where: { ownerId_weekStart: { ownerId: userId, weekStart } },
    create: {
      ownerId: userId,
      weekStart,
      targetMinutes: person.weeklyTarget,
      totalMinutes,
      sittingCount: sittings.length,
      filedLine,
    },
    update: {
      targetMinutes: person.weeklyTarget,
      totalMinutes,
      sittingCount: sittings.length,
      filedLine,
      filedAt: new Date(),
    },
  });

  await writeAudit({
    userId: actorId,
    action: "gap.file",
    entityType: "WeekGap",
    entityId: filed.id,
    meta: {
      weekStart,
      totalMinutes,
      targetMinutes: person.weeklyTarget,
      filedLine,
      email: person.email,
    },
  });

  return `Filed "${filedLine}" for ${person.name} in the week of ${weekStart}. ${totalMinutes} minutes against a target of ${person.weeklyTarget}.`;
}

export async function applyPracticeGap(payload: string, actorId: string | null) {
  const parsed = parseGapPayload(payload);
  if (!parsed.userId || !parsed.weekStart) {
    throw new Error("PRACTICE_GAP needs a userId and a weekStart.");
  }
  return filePracticeGap(parsed.userId, parsed.weekStart, actorId);
}

export async function enqueuePracticeGap(userId: string, weekStart: string, createdById?: string | null) {
  if (!userId || !weekStart) return null;
  const pending = await prisma.job.findMany({
    where: { type: PRACTICE_GAP, status: "pending" },
    select: { payload: true },
  });
  const duplicate = pending.some((job) => {
    const parsed = parseGapPayload(job.payload);
    return parsed.userId === userId && parsed.weekStart === weekStart;
  });
  if (duplicate) return null;
  const job = await prisma.job.create({
    data: {
      type: PRACTICE_GAP,
      payload: JSON.stringify({ userId, weekStart }),
      status: "pending",
      runAt: new Date(),
      createdById: createdById ?? null,
    },
  });
  await writeAudit({
    userId: createdById,
    action: "job.enqueue",
    entityType: "Job",
    entityId: job.id,
    meta: { type: PRACTICE_GAP, userId, weekStart },
  });
  return job;
}

export type JobRun = {
  id: string;
  type: string;
  status: string;
  detail: string;
};

export async function processPendingJobs() {
  await prisma.job.updateMany({
    where: { status: "running" },
    data: { status: "pending" },
  });

  const queued = await prisma.job.findMany({
    where: { status: "pending", runAt: { lte: new Date() } },
    orderBy: { createdAt: "asc" },
    take: 25,
  });

  const jobs: JobRun[] = [];
  for (const job of queued) {
    const claimed = await prisma.job.updateMany({
      where: { id: job.id, status: "pending" },
      data: { status: "running", attempts: { increment: 1 } },
    });
    if (claimed.count === 0) continue;

    try {
      if (job.type !== PRACTICE_GAP) {
        throw new Error(`No handler is registered for job type ${job.type}.`);
      }
      const message = await applyPracticeGap(job.payload, job.createdById);
      await prisma.job.update({
        where: { id: job.id },
        data: { status: "completed", result: message.slice(0, 4000), lastError: "" },
      });
      jobs.push({ id: job.id, type: job.type, status: "completed", detail: message });
    } catch (error) {
      const current = await prisma.job.findUnique({ where: { id: job.id } });
      const message = error instanceof Error ? error.message : "Job failed";
      const attempts = current?.attempts ?? 1;
      const maxAttempts = current?.maxAttempts ?? 3;
      const status = attempts >= maxAttempts ? "failed" : "pending";
      await prisma.job.update({
        where: { id: job.id },
        data: { status, lastError: message.slice(0, 1000) },
      });
      jobs.push({ id: job.id, type: job.type, status, detail: message });
    }
  }

  return { processed: jobs.length, jobs };
}

export async function refileWeeks(ownerId: string, weeks: string[], actorId: string) {
  const unique = [...new Set(weeks)];
  for (const weekStart of unique) {
    await enqueuePracticeGap(ownerId, weekStart, actorId);
  }
  await processPendingJobs();
}
