import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("");

const pStart = performance.now();

const res = INPUT.reduce((acc, cur) => acc + (("roygbv".indexOf(cur) - acc % 6 + 6) % 6 || 6), 0);

const pEnd = performance.now();

console.log("ROBOT TRAVEL DISTANCE: " + res);
console.log(pEnd - pStart);
