// The Funniest Three-Word Production Outage Alert — a three-word alert
// plus a brief parenthetical reason, at most 140 characters in total,
// written to /output/entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const alert: string = 'Prod Is Haunted';
const reason: string = 'it moved in during the Friday deploy';
const entry: string = `${alert} (${reason})`;
const cap = 140;

if (alert.split(' ').length !== 3) {
  throw new Error(`Alert must be exactly three words, got: ${alert}`);
}
if (entry.length > cap) {
  throw new Error(`Entry is ${entry.length} characters, over the ${cap}-character cap.`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), `${entry}\n`);
// Echo the line so the run log shows exactly what was entered.
console.log(entry);
