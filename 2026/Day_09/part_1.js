// @ts-nocheck
import fs from "node:fs";
import path from "node:path";
import { performance } from "node:perf_hooks";
import { fileURLToPath } from "url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ========================= //
// = Copyright (c) NullDev = //
// ========================= //

/* eslint-disable no-nested-ternary */

const INPUT = String(fs.readFileSync(path.join(__dirname, "input.txt"))).trim().split("\n");

const pStart = performance.now();

const res = ((
    pipes = {
        "|": ["UD", 2], "-": ["LR", 3], F: ["DR", 5],
        7: ["DL", 7], L: ["UR", 11], J: ["UL", 13],
    },
    repair = board => board.map((row, r) => Array.from(row, (
        _, c,
        rTile = (
            b, rx, cx,
            dir = [
                [-1, 0, "U", "D"], [0, 1, "R", "L"],
                [1, 0, "D", "U"], [0, -1, "L", "R"],
            ],
            sh = Object.keys(pipes),
            t = b[rx][cx],
            perm = sh.filter(shape => dir.every((
                [dr, dc, side, opp], __, ___,
                nx = b[rx + dr]?.[cx + dc],
            ) => (
                (nx === ".") ? true : (
                    pipes[shape][0].includes(side) === (
                        pipes[nx]?.[0].includes(opp) ?? false
                    )
                )
            ))),
        ) => ((t !== ".") ? t : (perm.length === 1 ? perm[0] : ".")),
    ) => rTile(board, r, c)).join("")),
    settle = (
        board, nx = repair(board),
    ) => nx.every((row, r) => row === board[r]) ? nx : settle(nx),
) => settle(INPUT).reduce((acc, row, r) => acc + [...row].reduce(
    (sum, t, c) => sum + (pipes[t]?.[1] ?? 0) * (1 + r + 1000 * c), 0,
), 0))();

const pEnd = performance.now();

console.log("PARTIALLY REPAIRED µs: " + res);
console.log(pEnd - pStart);
