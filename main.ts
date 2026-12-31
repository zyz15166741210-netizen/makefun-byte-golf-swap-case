// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
const [j] = readdirSync('/input');
writeFileSync('/output/' + j.slice(0, -3) + '.out', readFileSync('/input/' + j).map(d => ((d|32)-97&255)<26?d^32:d));
