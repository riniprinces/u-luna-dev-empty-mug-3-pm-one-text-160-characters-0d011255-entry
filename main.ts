// One text from a desk mug, sent at the lowest point of the afternoon.
//
// Morning coffee: gone by noon. Owner: hydrated, plant: watered, spoon:
// rinsed. Mug: still sitting exactly where it was left, because sitting
// is the one thing a mug is built to do. So it texts.
//
// Every draft below was judged on the same five points, heaviest first:
// an unmistakable 3 PM refill request, one specific surprising detail,
// a thirsty and slightly theatrical voice, a final phrase that carries
// the laugh, and humour clean enough for any break room.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

type Draft = {
  line: string;
  // [clear ask, surprising turn, mug voice, closing punch, clean]
  marks: [number, number, number, number, number];
  note: string;
};

const WEIGHTS = [3, 3, 2, 2, 1] as const;
const MAX_LINE = 155; // leaves room for the newline inside 160 total

const drafts: Draft[] = [
  {
    line: "it's 3pm. i'm empty, you're yawning at a spreadsheet, and one short walk to the coffee machine could save us both. mostly me.",
    marks: [9, 6, 8, 7, 10],
    note: "warm, but the spreadsheet yawn is familiar territory",
  },
  {
    line: "hi it's your mug. 3pm, still empty. the sticky note that says hydrate is stuck to ME, and honestly at this point it feels personal.",
    marks: [7, 8, 8, 8, 10],
    note: "the sticky note is a nice prop; the ask stays implied",
  },
  {
    // Winner. Two small betrayals (plant watered, spoon rinsed) prove
    // the owner has been up and moving all afternoon, which makes the
    // closing complaint fair: a handle is not a means of transport.
    line: "3pm. your mug here, tragically empty since noon. you've watered the plant and rinsed a spoon. coffee, please. i have a handle, not legs.",
    marks: [10, 9, 10, 10, 10],
    note: "explicit ask, jealous inventory, laugh saved for last",
  },
  {
    line: "3pm. empty since noon. you just asked the plant if it needed water. THE PLANT. i'm right here holding nothing but this morning's ghost.",
    marks: [7, 9, 9, 8, 10],
    note: "dramatic in the right way, but never actually asks",
  },
  {
    line: "it's 3pm and i'm bone dry. you've refilled your water bottle twice. i watched both times, like a thirsty little security camera.",
    marks: [8, 9, 8, 9, 10],
    note: "strong image; refill request could be plainer",
  },
  {
    line: "3pm check-in from your mug: dry since 11. you've microwaved lunch and refilled everything except the one thing here with a handle.",
    marks: [8, 7, 8, 8, 10],
    note: "tidy list, gentler ending than the winner",
  },
];

function weightedTotal(draft: Draft): number {
  return draft.marks.reduce(
    (sum, mark, index) => sum + mark * WEIGHTS[index],
    0,
  );
}

function fitsOneText(draft: Draft): boolean {
  const { line } = draft;
  return line.length >= 1 && line.length <= MAX_LINE && !/[\r\n]/.test(line);
}

const eligible = drafts.filter(fitsOneText);
if (eligible.length === 0) {
  throw new Error("every draft was too long for one text message");
}

const chosen = eligible.reduce((best, draft) =>
  weightedTotal(draft) > weightedTotal(best) ? draft : best,
);

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, `${chosen.line}\n`, "utf8");

console.log(chosen.line);
console.log(
  `${chosen.line.length} characters (${chosen.line.length + 1} in the file, newline included)`,
);
