import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n");

const pStart = performance.now();

const res = INPUT.reduce(
    (sum, code) => sum + 1 + [...code].findIndex( // @ts-ignore
        (_, i, clrs, slots = []) => clrs.every(
            (clr, j) => clr === "?" || (slots[j % (i + 1)] ??= clr) === clr,
        ),
    ), 0,
);

const pEnd = performance.now();

console.log("NUMBER OF REQUIRED INSTRUCTIONS: " + res);
console.log(pEnd - pStart);
