import { loadEnvFile } from "../src/lib/load-env";

const POSTS = [
  {
    slug: "weekly-minute-target",
    title: "The weekly minute target is a number you set",
    excerpt: "Practice Minute keeps one whole-number target on the account. The seeded player target is 40.",
    publishedAt: new Date("2026-10-07T09:00:00.000Z"),
    body: `The target is not a syllabus and it is not a pace. It is the number of minutes you decided this week should hold. New accounts open at 40. You can change it from the desk, and a clerk can change it from the targets screen.

The number is a whole count from 1 to 10080, which is the number of minutes in seven days. A decimal is rejected. The stand does not round a half minute up, because the sitting itself only accepts whole minutes.

Monday opens the week that the target is compared against. The same target applies to every week until you change it. When you do change it, PRACTICE_GAP files again for each week that already has sittings, so an old line does not keep a target you no longer use.

The worked example on this install is the player week: 25 minutes on Scale in C and 10 minutes on River theme. The sum is 35. Against 40, the filed line names a shortfall of 5.`,
  },
  {
    slug: "instrument-piece-and-minutes",
    title: "A sitting is an instrument, a piece, and minutes",
    excerpt: "Three fields and a date. Piano, Scale in C, and 25 is a complete sitting.",
    publishedAt: new Date("2026-10-21T09:00:00.000Z"),
    body: `A sitting has an instrument, a piece title, a whole number of minutes, and the calendar date you sat. The instrument is letters, stored in lowercase, two to thirty-two characters, with spaces allowed between words. Piano, cello, and french horn are valid. A description of the room is not.

The piece title is the name you use. Scale in C and River theme are the titles on the seeded week. The field allows letters, numbers, and simple punctuation, from two to eighty characters. Practice Minute does not look the title up in a catalog.

Minutes run from 1 to 1440. The date decides the Monday. A Tuesday sitting and a Friday sitting in the same Monday-to-Sunday span are one week when PRACTICE_GAP adds them.

The repertoire page groups rows that share an instrument and a title. River theme on piano stays one line even if you log it on two days. The same title on guitar would be a different line, because the instrument is part of the sitting.`,
  },
  {
    slug: "practice-gap-sentence",
    title: "How PRACTICE_GAP files one sentence",
    excerpt: "Under the target, the line names the shortfall. At the target or over it, the minutes you set are in.",
    publishedAt: new Date("2026-11-04T09:00:00.000Z"),
    body: `PRACTICE_GAP is the only job type on this install. It takes a person and a Monday, reads that person’s sittings for the week, reads the weekly target, and writes one WeekGap row.

If the sum is under the target, the filed line is: Short of the minutes you set by the difference. The seeded player week is 25 plus 10, which is 35, against a target of 40. The filed line is: Short of the minutes you set by 5.

If the sum is equal to the target, or higher than the target, the filed line is: The minutes you set are in. There is no separate sentence for going past the number. The stand does not scold a longer week.

A week with no sittings does not keep a filed line. The job removes a stale row instead of writing a sentence about a blank sheet. The queue runs from the admin jobs screen and from npm run jobs.`,
  },
  {
    slug: "gap-enabled-flag",
    title: "What gapEnabled does to a due job",
    excerpt: "When the flag is off, PRACTICE_GAP finishes without writing. The last filed line stays where it was.",
    publishedAt: new Date("2026-11-18T09:00:00.000Z"),
    body: `gapEnabled is an install setting, not a setting on each sitting. The registrar changes it from the settings screen. A clerk can see the value and cannot change it.

When the flag is on, PRACTICE_GAP upserts the line for that person and that Monday. The seeded player week becomes “Short of the minutes you set by 5.” while the flag is on and the target is 40.

When the flag is off, the job still completes. The result says the week was skipped because gapEnabled is off, and the filed line was left unchanged. Later edits can change the open sittings without moving the filed sentence until the flag is on again and a job runs.

The open arithmetic on the desk is the sum of the sittings you can see, compared with the target. The filed line is what PRACTICE_GAP last wrote. They match after a successful job. They can differ while the flag is off. The audit log records gap.file and gap.skip so the register shows which path the queue took.`,
  },
  {
    slug: "roles-on-the-stand",
    title: "Registrar, clerk, and player",
    excerpt: "Clerks can file gap lines and keep the journal. Clerks cannot edit roles or delete users.",
    publishedAt: new Date("2026-12-02T09:00:00.000Z"),
    body: `Three roles share this install. A player sets a weekly target, logs sittings, and reads their own filed lines. Public registration creates a player and nothing else. The starting target is 40.

A clerk can open every sitting, log a sitting for another person, run the job queue, edit journal entries, and close contact messages. The people screen does not offer a clerk a role menu or a delete button.

The refusal is not only hidden markup. If a clerk session posts a different role, the server action stops with “Staff cannot edit roles.” If a clerk session posts a delete, the server action stops with “Staff cannot delete users.”

The registrar can change roles, remove an account, and turn gapEnabled on or off. The install keeps at least one registrar. You cannot delete your own account from the people screen. Sessions are httpOnly cookies signed with HS256. A player who opens an admin address is sent to the forbidden page.`,
  },
];

async function main() {
  loadEnvFile();
  const bcrypt = (await import("bcryptjs")).default;
  const { prisma } = await import("../src/lib/prisma");
  const {
    addDays,
    assertGapRule,
    currentWeekStart,
    MET_LINE,
    mondayOf,
    SEED_TARGET,
    SEEDED_WEEK,
  } = await import("../src/lib/practice");
  const { enqueuePracticeGap, processPendingJobs } = await import("../src/lib/jobs");

  assertGapRule();

  await prisma.weekGap.deleteMany();
  await prisma.sitting.deleteMany();
  await prisma.job.deleteMany();
  await prisma.auditLog.deleteMany();
  await prisma.blogPost.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.plan.deleteMany();
  await prisma.setting.deleteMany();
  await prisma.user.deleteMany();

  const hash = (password: string) => bcrypt.hash(password, 10);
  const leila = await prisma.user.create({
    data: {
      name: "Leila Rahman",
      email: "admin@practiceminute.test",
      passwordHash: await hash("Admin12345!"),
      role: "ADMIN",
      title: "Stand registrar",
      weeklyTarget: SEED_TARGET,
    },
  });
  const omar = await prisma.user.create({
    data: {
      name: "Omar Faruque",
      email: "staff@practiceminute.test",
      passwordHash: await hash("Staff12345!"),
      role: "STAFF",
      title: "Desk clerk",
      weeklyTarget: 30,
    },
  });
  const anika = await prisma.user.create({
    data: {
      name: "Anika Sen",
      email: "user@practiceminute.test",
      passwordHash: await hash("User12345!"),
      role: "USER",
      title: "Home pianist",
      weeklyTarget: SEED_TARGET,
    },
  });

  await prisma.setting.createMany({
    data: [
      { key: "gapEnabled", value: "true" },
      { key: "standName", value: "Walnut practice stand" },
    ],
  });

  const weekStart = currentWeekStart();
  for (const row of SEEDED_WEEK) {
    const loggedOn = addDays(weekStart, row.dayOffset);
    await prisma.sitting.create({
      data: {
        instrument: row.instrument,
        pieceTitle: row.pieceTitle,
        minutes: row.minutes,
        loggedOn,
        weekStart: mondayOf(loggedOn),
        ownerId: anika.id,
      },
    });
  }

  const previousMonday = addDays(weekStart, -7);
  await prisma.sitting.create({
    data: {
      instrument: "piano",
      pieceTitle: "Hanon no. 1",
      minutes: 18,
      loggedOn: addDays(previousMonday, 1),
      weekStart: previousMonday,
      ownerId: anika.id,
    },
  });
  await prisma.sitting.create({
    data: {
      instrument: "piano",
      pieceTitle: "Evening prelude",
      minutes: 22,
      loggedOn: addDays(previousMonday, 4),
      weekStart: previousMonday,
      ownerId: anika.id,
    },
  });

  const staffDay = addDays(weekStart, 2);
  await prisma.sitting.create({
    data: {
      instrument: "guitar",
      pieceTitle: "Open chords",
      minutes: 12,
      loggedOn: staffDay,
      weekStart: mondayOf(staffDay),
      ownerId: omar.id,
    },
  });

  await enqueuePracticeGap(anika.id, weekStart, leila.id);
  await enqueuePracticeGap(anika.id, previousMonday, leila.id);
  await enqueuePracticeGap(omar.id, weekStart, leila.id);
  const summary = await processPendingJobs();
  if (summary.processed < 3 || summary.jobs.some((job) => job.status !== "completed")) {
    throw new Error(`PRACTICE_GAP did not complete the seeded weeks: ${JSON.stringify(summary)}`);
  }

  const anikaRows = await prisma.sitting.findMany({
    where: { ownerId: anika.id, weekStart },
    orderBy: { loggedOn: "asc" },
  });
  const signature = anikaRows.map((row) => `${row.instrument}|${row.pieceTitle}|${row.minutes}`).join(";");
  if (signature !== "piano|Scale in C|25;piano|River theme|10") {
    throw new Error(`Seeded week was ${signature}`);
  }
  const filed = await prisma.weekGap.findUnique({
    where: { ownerId_weekStart: { ownerId: anika.id, weekStart } },
  });
  if (!filed || filed.totalMinutes !== 35 || filed.targetMinutes !== 40) {
    throw new Error("The seeded week must file a sum of 35 against a target of 40.");
  }
  if (filed.filedLine !== "Short of the minutes you set by 5.") {
    throw new Error(`Filed line was ${filed.filedLine}`);
  }
  const earlier = await prisma.weekGap.findUnique({
    where: { ownerId_weekStart: { ownerId: anika.id, weekStart: previousMonday } },
  });
  if (!earlier || earlier.totalMinutes !== 40 || earlier.filedLine !== MET_LINE) {
    throw new Error("The previous week must meet the target and file the met line.");
  }
  const flag = await prisma.setting.findUnique({ where: { key: "gapEnabled" } });
  if (flag?.value !== "true") throw new Error("gapEnabled must be on.");

  for (const post of POSTS) {
    await prisma.blogPost.create({
      data: {
        ...post,
        published: true,
        authorId: leila.id,
      },
    });
  }

  await prisma.contactMessage.create({
    data: {
      name: "Harun Kabir",
      email: "harun@example.com",
      topic: "Teaching desk",
      body: "I keep four piano students and I want each of them to set a weekly minute target. Can a clerk log a sitting for a student and still be blocked from changing roles?",
      status: "open",
    },
  });

  await prisma.plan.createMany({
    data: [
      {
        name: "Home stand",
        priceLabel: "No charge",
        audience: "One player",
        detail: "A person who sets one weekly target and logs their own instrument, piece, and minutes.",
        features: "Weekly minute target starting at 40\nSittings and repertoire\nPRACTICE_GAP filed line\nCSV of your rows",
        sortOrder: 1,
        active: true,
      },
      {
        name: "Teaching desk",
        priceLabel: "Talk with the stand",
        audience: "A clerk",
        detail: "A teacher who logs sittings for students and reads every filed line, without editing roles.",
        features: "Every sitting on the stand\nQueue PRACTICE_GAP\nJournal and messages\nNo role edits and no deletes",
        sortOrder: 2,
        active: true,
      },
      {
        name: "School register",
        priceLabel: "Talk with the stand",
        audience: "A registrar",
        detail: "The person who keeps accounts, turns gapEnabled, and removes a player when the term ends.",
        features: "Roles and account removal\ngapEnabled and the stand name\nAudit of filings\nStill no checkout",
        sortOrder: 3,
        active: true,
      },
    ],
  });

  console.log(`Seeded ${anika.email} target ${SEED_TARGET}, week sum 35, line: ${filed.filedLine}`);
  await prisma.$disconnect();
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
