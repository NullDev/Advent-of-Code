// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-sequences */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n");

const pStart = performance.now();

const [res] = [Map.groupBy(
    INPUT.flatMap((
        l, _, __, [id, ...ids] = l.split(/[-,]/),
    ) => ids.flatMap(x => [[id, x], [x, id]])), ([id]) => id,
)].map((
    adj, _, __,
    dx = (start, dist = new Map([[start, 0]])) => (
        dist.forEach((d, id) => adj.get(id).forEach(([, nx]) => dist.has(nx) || dist.set(nx, d + 1))), dist
    ),
    corner = [...adj].find(([, edge]) => new Set(edge.map(([, nx]) => nx)).size === 2)[0],
    side = Math.sqrt(adj.size) - 1,
    d0 = dx(corner),
    d1 = dx([...d0].find(
        ([id, d]) => d === side && new Set(adj.get(id).map(([, nx]) => nx)).size === 2,
    )[0]),
    offset = (
        id, a = d0.get(id) - d0.get("1"), b = d1.get(id) - d1.get("1"),
    ) => [(a - b) / 2, (a + b) / 2],
) => [0, 1].flatMap(
    axis => [-1, 1].flatMap(sx => [-1, 1].map(sy => p => [47 + sx * p[axis], 30 + sy * p[1 - axis]])),
).find(ins => [["2", 29, 59], ["3", 56, 35]].every(
    ([id, ...coords]) => ins(offset(id)).every((v, i) => v === coords[i]),
))(offset("2026")).join(","));

const pEnd = performance.now();

console.log("COORDS OF LIGHT ID 2026: " + res);
console.log(pEnd - pStart);
