import { mkdirSync, writeFileSync } from "node:fs";

const call = `Tomorrow SOL closes above $65 as dip buyers defending the $58.60 double bottom squeeze shorts past the $63.85 seven-day midpoint.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, call, "utf8");
