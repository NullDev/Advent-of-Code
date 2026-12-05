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

    if (opcode === 1 || opcode === 2 || opcode === 7 || opcode === 8){
        const a = read(1);
        const b = read(2);
        const dest = INPUT[i + 3];

        if (opcode === 1) INPUT[dest] = a + b;
        if (opcode === 2) INPUT[dest] = a * b;
        if (opcode === 7) INPUT[dest] = Number(a < b);
        if (opcode === 8) INPUT[dest] = Number(a === b);

        i += 4;
    }
    else if (opcode === 3) (INPUT[INPUT[i + 1]] = 5) && (i += 2);
    else if (opcode === 4) res.push(read(1)) && (i += 2);
    else if (opcode === 5 || opcode === 6) i = (opcode === 5 ? read(1) !== 0 : read(1) === 0) ? read(2) : i + 3;
}

const pEnd = performance.now();

console.log("DIAGNOSTIC CODE (ID 5): " + res.at(-1));
console.log(pEnd - pStart);
