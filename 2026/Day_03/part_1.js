import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n").map(row => [...row]);

const pStart = performance.now();

const res = INPUT.map(r => r.flatMap((cell, x) => (cell === "#" ? [x] : []))).reduce(
    (sum, xs, y) => xs.reduce((acc, a, i) => acc + xs.slice(i + 1).filter(
        b => INPUT[y + b - a]?.[a] === "#" && INPUT[y + b - a][b] === "#").length, sum,
    ), 0,
);

const pEnd = performance.now();

console.log("SQUARES IN MAP: " + res);
console.log(pEnd - pStart);
