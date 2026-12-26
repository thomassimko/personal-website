// Post-build: inject SHA-256 hashes of inline executable scripts into
// out/_headers so the CSP can allow exactly those scripts (Next/Turbopack
// emits one inline bootstrap whose chunk names change every build) instead
// of 'unsafe-inline'. JSON data blocks (ld+json, __NEXT_DATA__) are not
// executable and need no hash.
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = join(process.cwd(), 'out');
const hashes = new Set();

const collect = (dir) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) collect(path);
    else if (entry.name.endsWith('.html')) {
      const html = readFileSync(path, 'utf8');
      for (const match of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
        const attrs = match[1];
        if (/type="(application\/ld\+json|application\/json)"/.test(attrs)) continue;
        const digest = createHash('sha256').update(match[2]).digest('base64');
        hashes.add(`'sha256-${digest}'`);
      }
    }
  }
};
collect(outDir);

const headersPath = join(outDir, '_headers');
const headers = readFileSync(headersPath, 'utf8');
if (!headers.includes('__CSP_SCRIPT_HASHES__')) {
  throw new Error('public/_headers is missing the __CSP_SCRIPT_HASHES__ placeholder');
}
writeFileSync(headersPath, headers.replace('__CSP_SCRIPT_HASHES__', [...hashes].join(' ')));
console.log(`CSP: allowed ${hashes.size} inline script hash(es)`);
