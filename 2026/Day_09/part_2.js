// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-nested-ternary, no-sequences */

const INPUT = String(fs.readFileSync(path.join(__dirname, "INPUT.txt"))).trim().split("\n");

const pStart = performance.now();

const res = ((
    pipes = {
        "|": ["UD", 2], "-": ["LR", 3], F: ["DR", 5],
        7: ["DL", 7], L: ["UR", 11], J: ["UL", 13],
    },
) => ((
    w = INPUT[0].length, h = INPUT.length,
    ts = INPUT.flatMap(row => Array.from(row)),
    shapes = Object.keys(pipes),
    dir = [
        [-1, 0, "U", "D"], [0, 1, "R", "L"],
        [1, 0, "D", "U"], [0, -1, "L", "R"],
    ],
    opens = (t, side) => pipes[t]?.[0].includes(side) ?? false,
    bound = ["#"],
    n1 = ts.findIndex(t => t !== "#"),
    tc = ts.filter(t => t !== "#").length,
    nx = ts.map((_, i) => dir.map((
        [dr, dc, side, opp], __, ___,
        r = Math.floor(i / w) + dr,
        c = i % w + dc,
    ) => [(r >= 0 && r < h && c >= 0 && c < w ? r * w + c : -1), side, opp])),
    prop = (
        ch, next = ch.map((op, i) => op.filter(
            t => nx[i].every(
                ([j, side, opp]) => (ch[j] ?? bound).some(
                    other => opens(t, side) === opens(other, opp),
                ),
            ),
        )),
    ) => ((next.some(op => op.length === 0)) ? null : (
        next.some((op, i) => op.length < ch[i].length) ? prop(next) : next
    )),
    node = (
        ch, seen = new Set([n1]),
    ) => (seen.forEach((_, i) => nx[i].forEach(([j, side]) => (
        (ch[i].some(t => opens(t, side))) && seen.add(j)
    ))), seen.size === tc),
    find = (
        ch, state = prop(ch),
        i = state && node(state) ? state.reduce(
            (best, op, idx) => op.length > 1 && (
                best === -1 || op.length < state[best].length
            ) ? idx : best, -1,
        ) : null,
    ) => i === null ? null : i === -1 ? state.map(([t]) => t) : state[i].reduce(
        (done, t) => done ?? find(state.with(i, [t])), null,
    ),
    done = tc && find(ts.map(t => t === "." ? shapes : [t])),
) => INPUT.map(
    (_, r) => done.slice(r * w, (r + 1) * w).join(""),
))().reduce((acc, row, r) => acc + [...row].reduce(
    (sum, t, c) => sum + (pipes[t]?.[1] ?? 0) * (1 + r + 1000 * c), 0,
), 0))();

const pEnd = performance.now();

console.log("FULLY REPAIRED µs: " + res);
console.log(pEnd - pStart);
