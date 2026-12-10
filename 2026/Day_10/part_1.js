// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .trim().split(/\n(?:[ \t]*\n)+/);

const pStart = performance.now();

const res = String(INPUT.reduce((p, grid) => p * BigInt(((
    g,
    w = g.indexOf("\n") + 1,
    memo = new Map(),
    tiles = re => [...g.matchAll(re)].map(m => m.index),
    shelters = tiles(/S/g),
    perm = tiles(/@/g).map((start, _, __, d = new Map([[start, 0]])) => (
        (d.forEach((steps, i) => [i - 1, i + 1, i - w, i + w].forEach(j => (
            (!d.has(j) && /[.@S]/.test(g[j] ?? "")) && d.set(j, steps + 1)
        ))), shelters.flatMap((s, j) => d.has(s) ? [[1n << BigInt(j), d.get(s)]] : []))
    )),
    best = (i = 0, used = 0n) => ((i === perm.length) ? 0 : (
        !memo.has(used) && memo.set(used, perm[i].reduce(
            (min, [bit, cost]) => (
                (used & bit) ? min : Math.min(min, cost + best(i + 1, used | bit))
            ), Infinity,
        )), memo.get(used)
    )),
) => best())(grid)), 1n));

const pEnd = performance.now();

console.log("PRODUCT OF MINIMUM INSTRUCTIONS: " + res);
console.log(pEnd - pStart);
