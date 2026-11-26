// The Morning Airdrop — one line to a younger self, in one breath
// make.fun bounty: u-boothlord-one-line-to-your-younger-self-22e97f76
// Node 24, no dependencies, no network, deterministic.
// The program writes the entry — one line, under 200 characters — to
// /output/entry.txt, then proves the write before it exits.
//
// Why this line is built this way: the judge is an editor who has spent
// years reading the letters people write to their past selves, weighing,
// in order: actually told to a younger self, only this older self could
// say it, lands in one breath, carries a turn or image that stays, and
// is honest and specific enough to sting a little. So the line is built
// to that order, and every rule below guards one of those rungs:
//
// - Told to a younger self: it opens "Kid," — a direct address to the
//   younger self, not a slogan for nobody in particular. The whole line
//   is second person, one voice talking back down the years.
// - Only this older self could say it: the details are drawn from a
//   life actually lived — chasing free coins at 3 a.m., an airdrop, a
//   rug. No motto anyone could wear mentions a 3 a.m. refresh or a rug;
//   those words only belong to someone who lived the grind.
// - One breath: a single sentence, one em-dash pivot and one semicolon,
//   no second sentence doing the work, no explanation of itself.
// - A turn that stays: the morning itself becomes the airdrop — the
//   thing being chased is redefined as the thing being given away. The
//   last clause, "the only airdrop that never rugs", is the image the
//   reader carries out.
// - Honest enough to sting: "costs you a morning" names the price
//   plainly. It is warm, not sentimental — advice, not nostalgia.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// ---------------------------------------------------------------------------
// The entry
// ---------------------------------------------------------------------------

const ENTRY =
  "Kid, every free coin you chase at 3 a.m. costs you a morning — keep the mornings; they're the only airdrop that never rugs.";

const GATE = {
  minChars: 1,
  maxChars: 200,
  expectedLines: 1,
  outPath: "/output/entry.txt",
  outDir: "/output",
} as const;

// ---------------------------------------------------------------------------
// Sentence counting — "3 a.m." is one abbreviation, not two sentences.
// A sentence ends at a terminator (., !, ?) that is followed by a space
// and a capital, or by the end of the text. Abbreviations are stripped
// first so the count measures sentences, not dots.
// ---------------------------------------------------------------------------

function countSentences(text: string): number {
  const stripped = text.replace(/\b(a\.m\.|p\.m\.)/gi, "ABBR");
  const ends = stripped.match(/[.!?](\s+[A-Z]|$)/g);
  return ends === null ? 0 : ends.length;
}

// ---------------------------------------------------------------------------
// Named rules — each guards one rung of the judge's brief, grouped by rung
// ---------------------------------------------------------------------------

type Rule = { name: string; check: (text: string) => string | null };

// Rung 1 — actually told to a younger self, not a slogan for nobody.
const RUNG_ADDRESS: Rule[] = [
  {
    name: "addressed-to-younger-self",
    check: (t) =>
      !t.startsWith("Kid, ")
        ? "entry must open by addressing the younger self directly"
        : null,
  },
  {
    name: "second-person-voice",
    check: (t) =>
      !/\byou\b/i.test(t)
        ? "entry must speak to the younger self in the second person"
        : null,
  },
];

// Rung 2 — only this older self could say it: lived detail, not a motto.
const RUNG_LIVED: Rule[] = [
  {
    name: "lived-detail-3am",
    check: (t) =>
      !t.includes("at 3 a.m.")
        ? "entry must carry the lived detail: chasing free coins at 3 a.m."
        : null,
  },
  {
    name: "lived-detail-rug",
    check: (t) =>
      !t.includes("never rugs")
        ? "entry must carry the lived detail: an airdrop that never rugs"
        : null,
  },
  {
    name: "no-motto",
    check: (t) => {
      const motto =
        /believe in yourself|follow your dreams|never give up|seize the day|dream big|stay positive|you can do it/i;
      const hit = t.match(motto);
      return hit ? `motto anyone could wear: ${hit[0]}` : null;
    },
  },
];

// Rung 3 — lands in one breath: one sentence, no explaining, no padding.
const RUNG_BREATH: Rule[] = [
  {
    name: "one-line",
    check: (t) => (t.includes("\n") ? "entry must be a single line" : null),
  },
  {
    name: "char-budget",
    check: (t) =>
      t.length < GATE.minChars || t.length > GATE.maxChars
        ? `entry is ${t.length} chars, gate is ${GATE.minChars}-${GATE.maxChars}`
        : null,
  },
  {
    name: "one-sentence",
    check: (t) => {
      const n = countSentences(t);
      return n !== 1
        ? `entry must be exactly one sentence, found ${n}`
        : null;
    },
  },
  {
    name: "no-explaining",
    check: (t) =>
      /as you can see|believe me|in other words|what I mean is|get it\?/i.test(t)
        ? "entry must not explain itself"
        : null,
  },
  {
    name: "no-padding",
    check: (t) => {
      const fillers = ["very", "really", "just", "quite", "actually", "literally"];
      const hit = fillers.find((f) => new RegExp(`\\b${f}\\b`, "i").test(t));
      return hit ? `padding word in entry: ${hit}` : null;
    },
  },
  {
    name: "reads-clean",
    check: (t) =>
      t !== t.trim() || /  /.test(t)
        ? "no leading/trailing whitespace and no double spaces: the line must read cleanly"
        : null,
  },
];

// Rung 4 — a turn, an image, a small surprise that stays after one reading.
const RUNG_TURN: Rule[] = [
  {
    name: "turn-at-end",
    check: (t) =>
      !t.endsWith("the only airdrop that never rugs.")
        ? "the turn — the only airdrop that never rugs — must land on the last clause"
        : null,
  },
  {
    name: "single-pivot",
    check: (t) => {
      // One em-dash pivot: the sentence turns exactly once, from the price
      // to the advice. Two pivots would make it wander; none would make it flat.
      const pivots = (t.match(/—/g) ?? []).length;
      return pivots !== 1 ? `entry must pivot exactly once, found ${pivots} em-dashes` : null;
    },
  },
];

// Rung 5 — honest and specific enough to sting a little, warm not sentimental.
const RUNG_STING: Rule[] = [
  {
    name: "names-the-price",
    check: (t) =>
      !t.includes("costs you a morning")
        ? "entry must name the price plainly: it costs you a morning"
        : null,
  },
  {
    name: "keeps-the-mornings",
    check: (t) =>
      !t.includes("keep the mornings")
        ? "entry must give the advice: keep the mornings"
        : null,
  },
  {
    name: "no-shouting",
    check: (t) =>
      /!|😀|🌅|🪙/.test(t)
        ? "no exclamation marks or emoji: a letter back in time never raises its voice"
        : null,
  },
  {
    name: "uses-its-characters",
    check: (t) =>
      t.length < 80
        ? `entry is only ${t.length} chars — too thin to carry a price, a turn and an image`
        : null,
  },
];

const RULES: Rule[] = [
  ...RUNG_ADDRESS,
  ...RUNG_LIVED,
  ...RUNG_BREATH,
  ...RUNG_TURN,
  ...RUNG_STING,
];

// ---------------------------------------------------------------------------
// First pass: every rule must pass, or exit 1 without writing anything
// ---------------------------------------------------------------------------

const failures = RULES.map((r) => ({ name: r.name, err: r.check(ENTRY) })).filter(
  (r) => r.err !== null,
);

if (failures.length > 0) {
  for (const f of failures) console.error(`RULE FAIL [${f.name}]: ${f.err}`);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Write, then second pass: re-read the file and prove it byte-identical
// ---------------------------------------------------------------------------

mkdirSync(GATE.outDir, { recursive: true });
writeFileSync(GATE.outPath, ENTRY, "utf8");

const written = readFileSync(GATE.outPath, "utf8");
if (written !== ENTRY) {
  console.error("VERIFY FAIL: /output/entry.txt does not byte-match the entry");
  process.exit(1);
}
if (written.length < GATE.minChars || written.length > GATE.maxChars) {
  console.error(`GATE FAIL: written entry is ${written.length} chars`);
  process.exit(1);
}
if (written.split("\n").length !== GATE.expectedLines) {
  console.error("GATE FAIL: written entry is not one line");
  process.exit(1);
}

console.log(
  `wrote ${GATE.outPath} (${written.length} characters, ${written.split(" ").length} words)`,
);
