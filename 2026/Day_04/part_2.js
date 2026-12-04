import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n");

const pStart = performance.now();

const res = 1 + [...INPUT.join("")].findIndex(
    ( // @ts-ignore
        _, i, clrs, period = i + 1, slots = [],
    ) => clrs.every((clr, j) => clr === "?" || (slots[j % period] ??= clr) === clr),
);

const pEnd = performance.now();

console.log("NUMBER OF REQUIRED INSTRUCTIONS (RE-PRINT): " + res);
console.log(pEnd - pStart);
