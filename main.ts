// Name the Robot Band.
// A funny name for a band made of robots, plus a few words on its hit song.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: the band name and its hit song, all in one line.
const ENTRY =
  "Ctrl+Alt+Defeat — hit single 'Have You Tried Turning Me Off and On Again?'";

// The gate: 1 to 200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(`entry fails the gate: ${ENTRY.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file holds exactly the entry text.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
