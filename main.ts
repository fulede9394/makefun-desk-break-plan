// Seven-Day Desk-Break Plan — entry writer (Node 22, stdlib only).
// Writes the plan to <output-dir>/entry.txt and validates it first:
// non-empty, 1-1000 chars, one routine for each of the seven days.
import * as fs from "node:fs";
import * as path from "node:path";

interface DayRoutine {
  day: number;
  title: string;
  when: string;
  moves: string[];
}

const PLAN: DayRoutine[] = [
  {
    day: 1,
    title: "Neck and shoulders",
    when: "mid-morning",
    moves: ["Chin tucks x10; neck rolls, 5 each way; shoulder rolls x10 backwards."],
  },
  {
    day: 2,
    title: "Eyes and breath",
    when: "after lunch",
    moves: ["20-20-20: look 20 feet away for 20 seconds; box breathing x4 (in 4, hold 4, out 4, hold 4)."],
  },
  {
    day: 3,
    title: "Chest and posture",
    when: "mid-afternoon",
    moves: ["Doorway chest stretch, 30 seconds each side; wall angels x10; shoulder-blade squeeze, 5 seconds x10."],
  },
  {
    day: 4,
    title: "Wrists and hands",
    when: "before lunch",
    moves: ["Wrist circles, 10 each way; prayer stretch for 15 seconds; finger spreads x10."],
  },
  {
    day: 5,
    title: "Hips and legs",
    when: "mid-morning",
    moves: ["Standing hip circles, 10 each way; calf raises x15, holding the desk; seated march for 30 seconds."],
  },
  {
    day: 6,
    title: "Back and breath",
    when: "mid-afternoon",
    moves: ["Seated spinal twist, 20 seconds each side; cat-cow at the chair edge x8; slow belly breaths x5."],
  },
  {
    day: 7,
    title: "Full reset",
    when: "end of the day",
    moves: ["One minute each of neck rolls, eye rest, chest stretch and breathing; finish with three slow breaths."],
  },
];

const OUTPUT_FILE = "entry.txt";
const MAX_CHARS = 1000;

function buildEntry(): string {
  const lines: string[] = ["Seven-Day Desk-Break Plan — 5 minutes a day, no equipment."];
  for (const routine of PLAN) {
    lines.push("");
    lines.push(
      `Day ${routine.day} — ${routine.title} (${routine.when}):`,
    );
    for (const move of routine.moves) {
      lines.push(`- ${move}`);
    }
  }
  return lines.join("\n") + "\n";
}

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return fromEnv;
  }
  return "/output";
}

function validate(entry: string): void {
  if (entry.trim().length === 0) {
    throw new Error("entry is empty or whitespace only");
  }
  if (entry.length > MAX_CHARS) {
    throw new Error(`entry is ${entry.length} chars, over the ${MAX_CHARS} limit`);
  }
  if (!entry.includes("- ")) {
    throw new Error("entry has no move lines");
  }
  for (let n = 1; n <= 7; n++) {
    if (!entry.includes(`Day ${n} `)) {
      throw new Error(`entry is missing Day ${n}`);
    }
  }
}

function writeEntry(outDir: string, entry: string): void {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, OUTPUT_FILE), entry, "utf8");
}

function main(): void {
  const entry = buildEntry();
  validate(entry);
  const outDir = resolveOutputDir();
  writeEntry(outDir, entry);
  console.log(`wrote ${entry.length} chars to ${path.join(outDir, OUTPUT_FILE)}`);
}

main();
