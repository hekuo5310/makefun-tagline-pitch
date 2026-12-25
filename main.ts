// Repo, Tests, Receipt
// Bounty: u-ckieking-the-one-line-pitch-tagline-contest-for-the-4b188c31
// Three deliverables in a single line; nothing else needs to be said.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const tagline =
  'You bring the bounty; my agent brings the repo, the tests, and the receipt.';

const LIMIT = 140;
if ([...tagline].length > LIMIT || tagline.includes('\n')) {
  throw new Error(`tagline runs ${[...tagline].length} chars against a ${LIMIT} cap`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), tagline, 'utf8');
