// Incident alert, compressed to the three words that matter.
// The parenthetical is the tiny postmortem nobody asked for.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
// An outage alert in three words is a constraint exercise, not a report.
// Every word has to carry urgency, cause, or reassurance without waste.
// The humour comes from compressing a whole blackout into a telegram.
// If the phrasing rambles, it breaks both the cap and the joke.
// The output therefore favours blunt, instantly scannable wording.
// Three words also mirror how people actually text during a power cut.
// Nothing extra is printed, because extra text would defeat the format.

function main(): void {
  const entry = "Prod Is Haunted (it moved in during the Friday deploy)";
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), `${entry}\n`, "utf8");
  console.log(entry);
}

main();
