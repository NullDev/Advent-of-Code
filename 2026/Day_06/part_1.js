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
    queue = new Set([...adj].flatMap(([id, edge]) => new Set(
        edge.map(([, x]) => x),
    ).size === 2 ? [id] : [])),
) => Array.from(queue, id => (
    adj.get(id).forEach(([, x]) => queue.add(x)), id
)).at(-1));

const pEnd = performance.now();

console.log("MIDDLE LIGHT ID: " + res);
console.log(pEnd - pStart);
