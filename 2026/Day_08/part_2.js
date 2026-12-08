// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const [seed, start, length] = String(fs.readFileSync(path.join(__dirname, "input.txt")))
    .trim().split("\n").map(e => e.split(": ")[1]);

const pStart = performance.now();

const res = Array.from({ length: Number(length) }, (
    _, j,
    at = (
        i, n = Math.floor((1 + Math.sqrt(8 * (i - seed.length) + 1)) / 2),
    ) => i < seed.length ? seed[i] : at(
        2 * n - 2 - (i - seed.length - n * (n - 1) / 2),
    ),
) => at(Number(start) + 100_000_000_000_000 - 1 + j)).join("");

const pEnd = performance.now();

console.log("NEW PASSWORD: " + res);
console.log(pEnd - pStart);
