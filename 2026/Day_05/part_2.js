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
)) => (seen.forEach(
    n => ops.forEach((op, _, __, m = op(n)) => m < 10_000n && seen.add(m)),
), [...seen].reduce((acc, n) => acc + n, 0n)))();

const pEnd = performance.now();

console.log("SUM OF EVERY REACHABLE NUMBER: " + res);
console.log(pEnd - pStart);
