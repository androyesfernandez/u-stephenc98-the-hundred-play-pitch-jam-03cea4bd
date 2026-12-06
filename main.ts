import { mkdirSync, writeFileSync } from "node:fs";

// Static Bloom — a four-line game pitch for The Hundred-Play Pitch Jam.
// The pitch is a fixed text: no randomness, no network, no timestamps,
// so every run writes byte-identical output.
const PITCH_LINES: string[] = [
  "Static Bloom",
  "You run a lonely radio station where alien languages bloom out of static, and every broadcast you decode rewrites what the last one meant.",
  "In the first 30 seconds you spin the dial, catch a drifting frequency, and match its pulsing tones to symbols to unlock its first word before the signal dies.",
  "Each run grows a brand-new alien grammar from a procedural language engine, so the same tones mean different words and no two players ever learn the same tongue.",
];

const OUTPUT_PATH = "/output/entry.txt";

// Join the four pitch lines with LF and end with a single trailing newline,
// so the file is a well-formed text file of exactly four lines.
function buildPitchText(lines: readonly string[]): string {
  return lines.join("\n") + "\n";
}

function writePitch(): void {
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, buildPitchText(PITCH_LINES), "utf8");
}

writePitch();
