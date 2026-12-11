// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-nested-ternary, no-param-reassign, no-unused-vars */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n");

const pStart = performance.now();

const res = ((
    min = (a, b) => a < b ? a : b,
    max = (a, b) => a > b ? a : b,
    abs = n => max(n, -n),
    ops = INPUT.map((
        l, _, __,
        [, , a, , b, , , cmp, y] = l.trim().split(/\s+/),
        flip = a !== "acc", x = BigInt(flip ? a : b),
    ) => ({ x, flip, cmp, cut: cmp ? BigInt(y) + BigInt(cmp === ">") : 0n })),
    r = ops.reduce((r1, { x }) => r1 + abs(x), abs(2026n)),
    jmp = ops.reduce((
        j, { x, flip, cmp, cut }, _, __,
        nx = new Map(), runLow = cmp === "<", $ = r -= abs(x),
        emit = (
            p, d, run, reflect = run && flip,
            pos = !run ? p : reflect ? x - p + 1n : p + x,
            k = min(max(pos, -r), r + 1n),
            sum = (nx.get(k) ?? 0n) + (reflect ? -d : d),
        ) => sum ? nx.set(k, sum) : nx.delete(k),
        left = [...j].reduce((sum, [p, d], ___, ____, low = p < cut) => (
            (emit(p, d, !cmp || low === runLow), cmp && low ? sum + d : sum)
        ), 0n),
    ) => (((left && (
        (emit(cut, -left, runLow) || 1) && emit(cut, left, !runLow)
    )), nx)), new Map([[-r, 1n], [r + 1n, -1n]])),
) => ([...jmp].reduce((n, [p, d]) => p <= 2026n ? n + d : n, 0n)))();

const pEnd = performance.now();

console.log("LOCATION IDS THAT PRODUCE 2026: " + res);
console.log(pEnd - pStart);
