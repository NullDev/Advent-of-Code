import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n").map(Number);

const pStart = performance.now();

const res = [...INPUT.reduce((counts, n) => counts.set(n, (counts.get(n) ?? 0) + 1), new Map())]
    .sort((a, b) => a[1] - b[1])
    .slice(0, 3)
    .reduce((product, [n]) => product * n, 1);

const pEnd = performance.now();

console.log("PRODUCT OF LEAST COMMON 3: " + res);
console.log(pEnd - pStart);
