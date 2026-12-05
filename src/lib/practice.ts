export const PRACTICE_GAP = "PRACTICE_GAP";
export const MET_LINE = "The minutes you set are in.";
export const SEED_TARGET = 40;

export const SEEDED_WEEK = [
  { instrument: "piano", pieceTitle: "Scale in C", minutes: 25, dayOffset: 1 },
  { instrument: "piano", pieceTitle: "River theme", minutes: 10, dayOffset: 4 },
] as const;

export function gapLine(totalMinutes: number, targetMinutes: number) {
  if (totalMinutes < targetMinutes) {
    return `Short of the minutes you set by ${targetMinutes - totalMinutes}.`;
  }
  return MET_LINE;
}

export function lineIsMet(line: string) {
  return line === MET_LINE;
}

export function parseInstrument(raw: string) {
  const value = raw.trim().toLowerCase().replace(/\s+/g, " ");
  if (!/^[a-z]+(?: [a-z]+){0,3}$/.test(value) || value.length < 2 || value.length > 32) {
    return { ok: false as const, error: "Instrument is 2 to 32 letters, with spaces between words." };
  }
  return { ok: true as const, value };
}

export function parsePiece(raw: string) {
  const value = raw.trim().replace(/\s+/g, " ");
  if (value.length < 2 || value.length > 80) {
    return { ok: false as const, error: "Piece title needs 2 to 80 characters." };
  }
  if (!/^[A-Za-z0-9][A-Za-z0-9 .,'’:#&()-]*$/.test(value)) {
    return { ok: false as const, error: "Piece title uses letters, numbers, and simple punctuation." };
  }
  return { ok: true as const, value };
}

export function parseMinutes(raw: string) {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false as const, error: "Minutes must be a whole number." };
  }
  const value = Number(trimmed);
  if (!Number.isInteger(value) || value < 1 || value > 1440) {
    return { ok: false as const, error: "Minutes must be a whole number from 1 to 1440." };
  }
  return { ok: true as const, value };
}

export function parseTarget(raw: string) {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) {
    return { ok: false as const, error: "The weekly target is a whole number of minutes." };
  }
  const value = Number(trimmed);
  if (!Number.isInteger(value) || value < 1 || value > 10080) {
    return { ok: false as const, error: "The weekly target is from 1 to 10080 minutes." };
  }
  return { ok: true as const, value };
}

export function parseDay(raw: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(raw)) return null;
  const [year, month, day] = raw.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    return null;
  }
  return raw;
}

export function todayIso(now = new Date()) {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function addDays(isoDate: string, days: number) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function mondayOf(isoDate: string) {
  const [year, month, day] = isoDate.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  const weekday = date.getUTCDay();
  const offset = weekday === 0 ? 6 : weekday - 1;
  date.setUTCDate(date.getUTCDate() - offset);
  return date.toISOString().slice(0, 10);
}

export function currentWeekStart(now = new Date()) {
  return mondayOf(todayIso(now));
}

export function sumMinutes(rows: { minutes: number }[]) {
  return rows.reduce((sum, row) => sum + row.minutes, 0);
}

export function assertGapRule() {
  const total = sumMinutes([...SEEDED_WEEK]);
  if (total !== 35) {
    throw new Error("Scale in C and River theme must sum to 35.");
  }
  if (SEEDED_WEEK[0].instrument !== "piano" || SEEDED_WEEK[1].instrument !== "piano") {
    throw new Error("Both seeded sittings are piano.");
  }
  if (SEEDED_WEEK[0].pieceTitle !== "Scale in C" || SEEDED_WEEK[0].minutes !== 25) {
    throw new Error("The first sitting is piano, Scale in C, 25.");
  }
  if (SEEDED_WEEK[1].pieceTitle !== "River theme" || SEEDED_WEEK[1].minutes !== 10) {
    throw new Error("The second sitting is piano, River theme, 10.");
  }
  const short = gapLine(total, SEED_TARGET);
  if (short !== "Short of the minutes you set by 5.") {
    throw new Error(`Filed line was ${short}`);
  }
  if (gapLine(SEED_TARGET, SEED_TARGET) !== MET_LINE) {
    throw new Error("A sum that meets the target must file the met line.");
  }
  if (gapLine(SEED_TARGET + 8, SEED_TARGET) !== MET_LINE) {
    throw new Error("A sum over the target must file the met line.");
  }
}
