// Repo, Tests, Receipt — entry for u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31.
// Three deliverables, one line, no wasted words.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = 'You bring the bounty; my agent brings the repo, the tests, and the receipt.';

const cap = 140;
if ([...entry].length > cap || entry.includes('\n')) {
  throw new Error(`entry breaks the ${cap}-character cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), entry, 'utf8');
