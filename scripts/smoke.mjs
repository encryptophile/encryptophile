/**
 * Build-time smoke test for encryptophile.
 * Verifies the built dist/ actually works: links, tool runtime contracts, routes, persona hygiene.
 * Run: node scripts/smoke.mjs   (after `npm run build`)
 */
import { readdir, readFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
let failures = 0;

const fail = (msg) => { console.error(`  X FAIL: ${msg}`); failures++; };
const ok = (msg) => console.log(`  ok ${msg}`);

async function walk(dir, acc = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) await walk(p, acc);
    else acc.push(p);
  }
  return acc;
}

// 1. every internal href in built HTML resolves to a real file
async function checkLinks() {
  const files = (await walk(dist)).filter(f => f.endsWith('.html'));
  const htmls = await Promise.all(files.map(f => readFile(f, 'utf8')));
  const hrefs = new Set();
  for (const h of htmls)
    for (const m of h.matchAll(/href="(\/[^"#]*)"/g)) hrefs.add(m[1]);
  for (const href of hrefs) {
    const candidates = href.endsWith('/')
      ? [join(dist, href, 'index.html')]
      : [join(dist, href), join(dist, href + '.html'), join(dist, href, 'index.html')];
    let found = false;
    for (const c of candidates) {
      try { await readFile(c); found = true; break; } catch {}
    }
    if (!found) fail(`dead link: ${href}`);
  }
  ok(`${hrefs.size} internal links resolve`);
}

// 2. tool pages contain their runtime contracts (catches API regressions like zxcvbn v4)
//    Scripts may be inline or bundled into /_astro/*.js — follow <script src> references too.
async function checkToolScripts() {
  const contracts = {
    'tools/password-generator/index.html': [
      'EFF_WORDLIST', 'getRandomValues',
      /pwOut.{0,30}textContent\s*=\s*lastPw/s,   // output must be rendered, not just computed
    ],
    // identifiers get minified in bundles — assert on user-facing strings and
    // contract strings that survive minification (algo labels, v4 API result keys)
    'tools/hash-verifier/index.html': ['dropZone', 'expected', 'SHA3-256', 'SHA3-384', 'SHA3-512', 'BLAKE2s-256'],
    'tools/strength-analyzer/index.html': ['pwInput', 'crackTimes', 'offlineSlowHashingXPerSecond', 'VERY WEAK'],
  };
  for (const [page, needles] of Object.entries(contracts)) {
    try {
      const h = await readFile(join(dist, page), 'utf8');
      // gather external script payloads referenced by this page
      let payload = h;
      for (const m of h.matchAll(/<script[^>]*src="(\/[^"]+\.js)"/g)) {
        payload += await readFile(join(dist, m[1]), 'utf8').catch(() => '');
      }
      let pageOk = true;
      for (const n of needles) {
        const hit = n instanceof RegExp ? n.test(payload) : payload.includes(n);
        if (!hit) { fail(`${page}: missing ${n}`); pageOk = false; }
      }
      if (pageOk) ok(`${page} runtime contract intact`);
    } catch { fail(`${page} not built`); }
  }
}

// 3. serve dist and hit the routes — proves the static deploy works
function checkRoutes() {
  return new Promise((resolve) => {
    const srv = spawn('npx', ['astro', 'preview', '--port', '4390'], { cwd: root, stdio: 'ignore' });
    const routes = ['/', '/learn/', '/learn/01-encryption-vs-hashing/', '/tools/hash-verifier/',
      '/tools/password-generator/', '/tools/strength-analyzer/', '/favorites/', '/about/', '/favicon.svg'];
    setTimeout(async () => {
      for (const r of routes) {
        try {
          const res = await fetch(`http://localhost:4390${r}`);
          if (res.status !== 200) fail(`route ${r} -> ${res.status}`); else ok(`route ${r} -> 200`);
        } catch { fail(`route ${r} unreachable`); }
      }
      srv.kill();
      setTimeout(resolve, 300);
    }, 2500);
  });
}

// 4. persona hygiene: no personal identifiers anywhere in dist
async function checkHygiene() {
  const leaks = ['golden helix', 'under canvas', 'linuxadhd', 'bozeman, mt', 'jeffp@'];
  const files = await walk(dist);
  for (const f of files) {
    if (!/\.(html|js|css|svg|txt|xml|json)$/i.test(f)) continue;
    const c = await readFile(f, 'utf8').catch(() => '');
    for (const leak of leaks) {
      if (c.toLowerCase().includes(leak)) fail(`persona leak "${leak}" in ${f.replace(root, '')}`);
    }
  }
  ok('persona hygiene scan clean');
}

console.log('encryptophile smoke test\n========================');
await checkLinks();
await checkToolScripts();
await checkRoutes();
await checkHygiene();

if (failures) { console.error(`\n${failures} FAILURE(S)`); process.exit(1); }
console.log('\nall checks passed.');
