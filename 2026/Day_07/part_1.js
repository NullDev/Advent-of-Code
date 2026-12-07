// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-nested-ternary, no-use-before-define */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt")))
    .trim().split("\n").map(line => line.split(" is "));

const pStart = performance.now();

const res = ((
    m = Object.create(null),
    t = new Map(INPUT),
    loc = name => (m[name] ??= ev(t.get(name).split(" "))),
    ev = ([op, a, b, c], coords = s => s.split(",").map(Number)) => op === "at" ? coords(a)
        : op === "between" ? loc(a).map((x, i) => (x + loc(c)[i]) / 2)
            : coords(op).map((dx, i) => dx + loc(b)[i]),
) => loc("SHOVEL").join(","))();

const pEnd = performance.now();

console.log("COORDINATE OF SHOVEL: " + res);
console.log(pEnd - pStart);
