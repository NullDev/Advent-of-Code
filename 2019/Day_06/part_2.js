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

const parentOf = new Map(INPUT.map(([parent, child]) => [child, parent]));

const start = parentOf.get("YOU");
const goal = parentOf.get("SAN");

const sDist = new Map();

let d = 0;
for (let node = start; node !== undefined; node = parentOf.get(node)){
    sDist.set(node, d);
    d++;
}

let node = goal;
let eDist = 0;

while (!sDist.has(node)){ // @ts-ignore
    node = parentOf.get(node);
    eDist++;
}

const res = sDist.get(node) + eDist;

const pEnd = performance.now();

console.log("MINIMAL ORBITS: " + res);
console.log(pEnd - pStart);
