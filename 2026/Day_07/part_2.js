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

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt")))
    .trim().split("\n").map(line => line.split(" is "));

const pStart = performance.now();

const res = ((
    lead = row => Object.keys(row).reduce(
        (first, key) => row[key] && key < first ? key : first, "a",
    ),
    add = (row, key, n) => ((row[key] = (row[key] ?? 0) + n), row),
    elim = (
        row, pv, key = lead(row), piv = pv.get(key), fac = piv && row[key] / piv[key],
    ) => piv ? (
        Object.entries(piv).reduce((r, [k, n]) => add(r, k, -fac * n), row),
        delete row[key],
        elim(row, pv)
    ) : row,
    piv = INPUT.reduce((
        pv, [name, rule], _, __,
        [op, a, b, c] = rule.trim().split(/\s+/),
        mid = op === "between",
        refs = mid ? [a, c] : op === "at" ? [] : [b],
        [x, y] = mid ? [0, 0] : (op === "at" ? a : op).split(",").map(Number),
        row = elim(refs.reduce((r, k) => add(r, k, -1), {
            [name]: mid ? 2 : 1, x: -x, y: -y,
        }), pv),
        key = lead(row),
    ) => key === "a" ? pv : pv.set(key, row), new Map()), ans = elim({ X: 1 }, piv),
) => [ans.x ?? 0, ans.y ?? 0].join(","))();

const pEnd = performance.now();

console.log("COORDINATE OF X: " + res);
console.log(pEnd - pStart);
