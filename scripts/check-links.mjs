// Checks every external link in the built site (dist/). Prints broken ones; exits 1 if any.
// Usage: npm run build && npm run check:links
// Some sites block bots (403/429/999); those are reported separately as "unsure", not broken.
import fs from 'node:fs';
import path from 'node:path';

const DIST = path.resolve('dist');
const files = [];
(function walk(d) {
  for (const f of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, f.name);
    if (f.isDirectory()) walk(p);
    else if (f.name.endsWith('.html')) files.push(p);
  }
})(DIST);

const links = new Map(); // url -> first page
for (const f of files) {
  const html = fs.readFileSync(f, 'utf8');
  for (const m of html.matchAll(/href="(https?:\/\/[^"#]+)/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (/accessibilitynotebook\.com|localhost/.test(url)) continue;
    if (!links.has(url)) links.set(url, path.relative(DIST, f));
  }
}

async function check(url) {
  const opts = { redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; link-check)' } };
  try {
    let r = await fetch(url, { ...opts, method: 'HEAD' });
    if (r.status >= 400) r = await fetch(url, { ...opts, method: 'GET' });
    return r.status;
  } catch (e) {
    return 'error: ' + (e.cause?.code || e.name);
  }
}

const broken = [], unsure = [];
const queue = [...links];
await Promise.all(Array.from({ length: 8 }, async () => {
  while (queue.length) {
    const [url, page] = queue.shift();
    const s = await check(url);
    if (s === 404 || s === 410 || (typeof s === 'string' && /ENOTFOUND/.test(s))) broken.push([s, url, page]);
    else if (typeof s === 'string' || s >= 400) unsure.push([s, url, page]);
  }
}));

console.log(`${links.size} external links checked.`);
for (const [s, u, p] of broken) console.log(`BROKEN ${s} ${u} (on ${p})`);
for (const [s, u, p] of unsure) console.log(`unsure ${s} ${u} (on ${p})`);
process.exit(broken.length ? 1 : 0);
