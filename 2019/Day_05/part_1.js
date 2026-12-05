// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split(",").map(Number);

const pStart = performance.now();

const res = [];
for (let i = 0; ;){
    const inst = INPUT[i];
    const opcode = inst % 100;

    if (opcode === 99) break;

    const read = offset => Math.floor(
        inst / 10 ** (offset + 1),
    ) % 10 === 1 ? INPUT[i + offset] : INPUT[INPUT[i + offset]];

    if (opcode === 1 || opcode === 2){
        INPUT[INPUT[i + 3]] = opcode === 1
            ? read(1) + read(2)
            : read(1) * read(2);
        i += 4;
    }

    if (opcode === 3) (INPUT[INPUT[i + 1]] = 1) && (i += 2);
    if (opcode === 4) output.push(read(1)) && (i += 2);
}

const pEnd = performance.now();

console.log("DIAGNOSTICS CODE: " + res.at(-1));
console.log(pEnd - pStart);
