// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-unused-vars */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim();

const pStart = performance.now();

// This is p much queue-based Bellman–Ford. Just... as a one-liner
const res = ((
    rooms = [...INPUT.matchAll(/^Room "(.)":\s+(\S+(?:\r?\n\S+)*)\s+([.#]+(?:\r?\n[.#]+)*)/gm)]
        .map(([, c, a, b]) => [c, a.split(/\r?\n/), b.split(/\r?\n/)]),
    [, map, floor] = rooms.find(([c]) => c === "T"), key = (x, y) => `${x},${y}`,
    cmp = (
        grid, tiles, s, ports = [], g = [], ids = new Map(),
        _a = grid.forEach((row, y) => [...row].forEach((
            c, x, _, [p, d] = tiles[c], offset = ports.length,
        ) => (p.forEach(([a, b], i, __, xy = [x * s + a, y * s + b]) => (
            ids.set(key(...xy), ports.push(xy) - 1) && g.push(
                d[i].flatMap((w, j) => i !== j && w < Infinity ? [[offset + j, w]] : []),
            )
        ))))),
        _b = ports.forEach(([x, y], i) => [
            (x + 1) % s === 0 && key(x + 1, y), (y + 1) % s === 0 && key(x, y + 1),
        ].filter(p => ids.has(p)).forEach(
            (p, _, __, j = ids.get(p)) => ((g[i].push([j, 1]), g[j].push([i, 1]))),
        )),
        rim = x => x === 0 || x === grid.length * s - 1,
        edge = ports.flatMap((p, i) => p.some(rim) ? [i] : []),
        dist = edge.map((
            start, _, __, q = [start], d = g.map(() => Infinity),
        ) => ((((d[start] = 0), q.values().forEach(i => {
            g[i].forEach(([j, w]) => ((d[i] + w >= d[j]) ? null : ((d[j] = d[i] + w), q.push(j))));
        })), edge.map(i => d[i])))),
        keep = edge.flatMap((p, i) => ports[p].every(rim) || dist[i].some(
            (d, j) => i !== j && d < Infinity,
        ) ? [i] : []),
    ) => ([keep.map(i => ports[edge[i]]), keep.map(i => keep.map(j => dist[i][j]))]),
    build = (t, s, i) => Object.fromEntries(rooms.map(([c, ...g]) => [c, cmp(g[i], t, s)])),
    [ports, d] = cmp(map, Array.from({ length: 8 }).reduce(
        (t1, _, i) => build(t1, floor.length * map.length ** i, 0),
        build({ ".": [[[0, 0]], [[0]]], "#": [[], []] }, 1, 1),
    ), floor.length * map.length ** 8),
) => Math.min(Infinity, ...ports.flatMap(([x], i) => x === 0 ? d[i].filter(
    (_, j) => ports[j][0] === floor.length * map.length ** (8 + 1) - 1,
) : [])))();

const pEnd = performance.now();

console.log("FEWEST STEPS LEFT -> RIGHT: " + res);
console.log(pEnd - pStart);
