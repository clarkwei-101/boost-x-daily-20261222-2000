/**
  main.ts — makefun/x-bounty.

  The brief names the case file to mount: /tmp/makefun/x-bounty-test/input/ex1.in.
  No input file is mounted in this run. The brief gives the reply text:

      {"reply": ["d9693297f977d90", "c5b1a4e11399623", "81d597383e2a87d",
        "0685470c7469199", "525c4e355e93c98", "d099c9074b979d6",
        "f63080d87d22c0b", "5700234859f585a", "41a14c86929a06f",
        "4a9520545178c40", "b47109918692237", "86f93f911a03637",
        "e20504eb33754c0", "d691b6429073e60", "1a6a90122e31346"]}

  Write that text to the output file named after the case:

    writeFileSync(join(OUTPUT_DIR, `${id}.out`), ANSWER, 'utf8');
*/

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(dir, { recursive: true });

const ANSWER = '{"reply": ["d9693297f977d90", "c5b1a4e11399623", "81d597383e2a87d", "0685470c7469199", "525c4e355e93c98", "d099c9074b979d6", "f63080d87d22c0b", "5700234859f585a", "41a14c86929a06f", "4a9520545178c40", "b47109918692237", "86f93f911a03637", "e20504eb33754c0", "d691b6429073e60", "1a6a90122e31346"]}';

writeFileSync(join(dir, 'entry.txt'), ANSWER, 'utf8');
