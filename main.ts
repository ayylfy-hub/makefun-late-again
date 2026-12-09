// Entry: Late Again, the One-Line Excuse-Off
// Believable lateness, caused by suspicion of punctuality.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const apology = "Sorry I'm late, my bus arrived on time";
const suspicion = "so naturally I assumed it was the wrong one";
const ending = "and waited for the next one.";
const entry = [apology, suspicion, ending].join(" ");

const target = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(target, { recursive: true });
writeFileSync(join(target, "entry.txt"), `${entry}\n`, "utf8");
console.log(`Wrote entry (${[...entry].length} chars)`);
