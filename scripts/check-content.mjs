/**
 * Translation parity check.
 *
 * Guards the one thing that silently rots in a multilingual app: a key added
 * to one dictionary and forgotten in the other. Run with `npm run check:content`
 * (and in CI) — it exits non-zero if the shapes drift apart.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const CONTENT_DIR = join(dirname(fileURLToPath(import.meta.url)), '..', 'content');
const REFERENCE = 'en';

const load = (locale) =>
  JSON.parse(readFileSync(join(CONTENT_DIR, `content.${locale}.json`), 'utf8'));

const locales = readdirSync(CONTENT_DIR)
  .map((f) => f.match(/^content\.([a-z-]+)\.json$/)?.[1])
  .filter(Boolean);

/** Every leaf and container path in an object, e.g. `hero.stats[0].label`. */
function keyPaths(value, prefix = '') {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => keyPaths(item, `${prefix}[${i}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([k, v]) =>
      keyPaths(v, prefix ? `${prefix}.${k}` : k),
    );
  }
  return [prefix];
}

const reference = keyPaths(load(REFERENCE));
let failed = false;

for (const locale of locales.filter((l) => l !== REFERENCE)) {
  const actual = new Set(keyPaths(load(locale)));
  const missing = reference.filter((k) => !actual.has(k));
  const extra = [...actual].filter((k) => !reference.includes(k));

  if (missing.length || extra.length) {
    failed = true;
    console.error(`\n✗ content.${locale}.json does not match content.${REFERENCE}.json`);
    missing.forEach((k) => console.error(`    missing: ${k}`));
    extra.forEach((k) => console.error(`    unexpected: ${k}`));
  } else {
    console.log(`✓ content.${locale}.json matches content.${REFERENCE}.json (${reference.length} keys)`);
  }
}

if (failed) process.exit(1);
