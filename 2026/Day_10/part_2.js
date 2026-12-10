// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-nested-ternary, no-param-reassign */

const INPUT = fs.readFileSync(path.join(__dirname, "input.txt"), "utf8")
    .trim().split(/\n(?:[ \t]*\n)+/);

const pStart = performance.now();

const res = String(INPUT.reduce((acc, grd) => acc * BigInt(((
    g, n = g.length, w = g.indexOf("\n") + 1, dirs = [-1, 1, -w, w],
    open = p => /[.@S]/.test(g[p] ?? ""),
    move = (p, d) => open(p + d) ? p + d : p,
    st = [...g.matchAll(/@/g)].map(m => m.index),
    goals = st.map((
        p, _, __, area = new Set([p]),
    ) => ((area.forEach(q => dirs.forEach(
        d => area.add(move(q, d)),
    )), [...area].filter(q => g[q] === "S")[0]))),
    back = dirs.map(d => Array.from(
        g, (_, p) => [p - d, p].filter(q => open(q) && move(q, d) === p),
    )),
    pairs = goals.flatMap((a, i) => goals.flatMap((
        b, j, _,
        dist = new Map([[a * n + b, 0]]),
        tar = st[i] * n + st[j],
    ) => ((i >= j && goals.length > 1) ? [] : (dist.forEach((s, key) => (
        st.length > 2 || !dist.has(tar)
    ) && back.forEach(
        prev => prev[Math.floor(key / n)].forEach(
            x => prev[key % n].forEach(y => (
                (!dist.has(x * n + y)) && dist.set(x * n + y, s + 1)
            )),
        ),
    )), [ps => dist.get(ps[i] * n + ps[j]) ?? Infinity])))),
    lower = ps => pairs.reduce((h, pair) => Math.max(h, pair(ps)), 0),
    run = (
        lim, seen = new Map(), nx = Infinity,
        search = (ps, left, h = lower(ps), key = ps.join()) => ((h > left)
            ? ((nx = Math.min(nx, lim - left + h)), false)
            : (h === 0) ? true : ((seen.get(key) ?? -1) >= left)
                ? false : (seen.set(key, left), dirs.some(
                    d => search(ps.map(p => move(p, d)), left - 1),
                ))),
    ) => search(st, lim) ? lim : run(nx),
) => st.length <= 2 ? lower(st) : run(lower(st)))(grd)), 1n));

const pEnd = performance.now();

console.log("PRODUCT OF MINIMUM INSTRUCTIONS (GROUPED): " + res);
console.log(pEnd - pStart);
