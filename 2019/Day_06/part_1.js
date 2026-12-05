import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n").map(e => e.split(")"));

const pStart = performance.now();

const childrenOf = new Map();

for (const [parent, child] of INPUT){
    if (!childrenOf.has(parent)) childrenOf.set(parent, []);
    childrenOf.get(parent).push(child);
}

function cnt(node = "COM", depth = 0){
    let total = depth;
    for (const child of childrenOf.get(node) ?? []) total += cnt(child, depth + 1);
    return total;
}

const res = cnt();

const pEnd = performance.now();

console.log("ORBITS: " + res);
console.log(pEnd - pStart);
