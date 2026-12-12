// Restart Required to Update: The Honest One-Line Popup.
// A make.fun one-line entry: Node 22, standard library only,
// no network and no input of any kind.
//
// The program writes exactly one line to entry.txt inside the output
// directory: $MAKEFUN_OUTPUT_DIR when set, --output <dir> when given,
// otherwise /output. Nothing else goes into the file, because the
// sealed gate reads that file as the whole entry and checks that it
// is UTF-8 text of 1 to 199 characters, not only white space.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The popup, saying the quiet part out loud. It admits the update
// contains nothing the user asked for, promises one feature they
// will hate, and names the real cost: a 23-minute progress bar
// stuck on "almost done". The closing turn is the painful part —
// the system can see the 40 unsaved tabs perfectly well, and it is
// going to restart anyway.
const LINE =
  "Restart to update: nothing you asked for, one feature you'll " +
  "hate, and a 23-minute 'almost done' — yes, we saw the 40 " +
  "unsaved tabs. No, we won't wait.";

// Length guard, checked before anything is written: the gate accepts
// 1 to 199 characters on one line, so fail loudly here rather than
// produce an entry the checker would reject as invalid. The newline
// test keeps a future edit from quietly turning this into two lines.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes('\n')) {
  throw new Error(
    `entry line is ${LINE.length} characters, outside the 1..199 one-line limit`,
  );
}

function outputDir(): string {
  const at = process.argv.indexOf('--output');
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

// Write the single line with one trailing newline, and echo it to
// stdout so a human running the program by hand sees exactly what
// was entered — no extra decoration in either place.
const out = outputDir();
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), `${LINE}\n`, 'utf8');
process.stdout.write(`${LINE}\n`);
