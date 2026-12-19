// Explain a modern job to grandma in one sentence. Kitchen-table
// words only, no jargon, one small laugh at the end of the ladder.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const grandmaLine = [
  "Grandma, I'm a cloud engineer: I keep other people's photos",
  "and files in a giant shared attic, and fix the ladder when",
  "it breaks.",
].join(" ");

if (!grandmaLine.endsWith(".")) throw new Error("needs a full stop");
if (grandmaLine.length > 200) throw new Error("past the character gate");

const attic = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(attic, { recursive: true });
writeFileSync(join(attic, "entry.txt"), grandmaLine + "\n", "utf8");
console.log("grandma line saved:", grandmaLine.length, "characters");
// Revised: attic and ladder stay, because grandma owns both and needs no glossary.
