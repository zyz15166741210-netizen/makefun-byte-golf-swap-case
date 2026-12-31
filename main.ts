import { readdirSync, readFileSync, writeFileSync } from "node:fs";
writeFileSync("/output/" + readdirSync("/input")[0].slice(0, -3) + ".out", readFileSync("/input/" + readdirSync("/input")[0]).map(c => c > 64 && c < 91 ? c + 32 : c > 96 && c < 123 ? c - 32 : c));
