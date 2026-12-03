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

const res = INPUT.flatMap((row, y) => row.flatMap((cell, x) => (cell === "#" ? [[x, y]] : []))).reduce(
    (sum, [px, py], i, t) => sum + t.slice(i + 1).filter((
        [qx, qy], _, __, dx = qx - px, dy = qy - py,
    ) => dx > 0 && INPUT[py + dx]?.[px - dy] === "#" && INPUT[qy + dx]?.[qx - dy] === "#").length, 0,
);

const pEnd = performance.now();

console.log("SQUARES IN MAP (ROTATED): " + res);
console.log(pEnd - pStart);
