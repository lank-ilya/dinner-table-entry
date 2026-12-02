// The Dinner Table Argument Line
// One line, at most 180 characters: the dinner table argument line.
// The program writes it to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

function arg(name: string, fallback: string): string {
  const at = process.argv.indexOf(`--${name}`);
  if (at >= 0 && at + 1 < process.argv.length) return process.argv[at + 1]!;
  const withEquals = process.argv.find((a) => a.startsWith(`--${name}=`));
  return withEquals === undefined ? fallback : withEquals.slice(name.length + 3);
}

const line =
  "Pass the potatoes. No, not those — the ones you ruined last Thanksgiving, which is exactly why nobody trusts you with the good serving spoon anymore.";

if (line.length > 180) {
  process.stderr.write(`line: line is ${line.length} characters, over the 180 cap\n`);
  process.exit(1);
}

const out = arg('output', process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), line);
process.stdout.write(`line: wrote ${join(out, 'entry.txt')} (${line.length} characters)\n`);
