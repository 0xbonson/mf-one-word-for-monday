// Writes the entry for "One Word for Monday": one brisk, name-like replacement for Monday.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Mond";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, `${ENTRY}\n`, "utf8");
