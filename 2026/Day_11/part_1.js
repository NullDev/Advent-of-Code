import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-nested-ternary */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n");

const pStart = performance.now();

const res = INPUT.reduce((
    acc, l, _, __,
    [, , left, , right, , , cmp, y] = l.trim().split(/\s+/),
) => ((
    cmp === "<" ? acc >= +y : cmp === ">" && acc <= +y
) ? acc : (left === "acc" ? acc + +right : +left - acc)), 2026);

const pEnd = performance.now();

console.log("2026 LOCATIOIN ID: " + res);
console.log(pEnd - pStart);
