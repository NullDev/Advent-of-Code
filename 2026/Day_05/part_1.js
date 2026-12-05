// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-sequences, no-nested-ternary */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim();

const pStart = performance.now();

const res = ((seen = new Set([0n]), ops = Array.from(INPUT.matchAll(/\[(.+?)\]/g),
    ([, btn], _, [a, b] = btn.split("->"), op = a[0]) =>
        op === "*" || op === "/" ? (k => op === "*" ? n => n * k : n => n / k)(BigInt(a.slice(1)))
            : b !== undefined ? n => BigInt(String(n).replaceAll(a, b))
                : a === "oct" ? n => BigInt(n.toString(8))
                    : a === "bksp" ? n => n / 10n
                        : n => BigInt(`${n}${a}`),
)) => ([1, 2, 3].reduce(
    head => head.flatMap(n => ops.map(op => op(n)).filter(m => !seen.has(m) && seen.add(m))), [0n],
), [...seen].reduce((acc, n) => acc + n, 0n)))();

const pEnd = performance.now();

console.log("SUM IN THREE BUTTON PRESSES: " + res);
console.log(pEnd - pStart);
