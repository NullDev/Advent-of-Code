import { performance } from "node:perf_hooks";

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

const pStart = performance.now();

const result = "ggs";

const pEnd = performance.now();

console.log("FINALLY DONE: " + result);
console.log(pEnd - pStart);
