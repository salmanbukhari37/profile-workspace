#!/usr/bin/env node
/**
 * Regenerates two static assets from the built site (`out/`), using headless Chrome so they
 * match the real fonts and design:
 *   - public/salman-bukhari-cv.pdf  ← /cv   (A4 PDF)
 *   - public/og-image.png           ← /og   (1200×630 social-share card)
 *
 * Usage (from the repo root):  pnpm cv:pdf   (= nx build, then this script)
 * Run it after changing data.ts, then commit the two files; deploys ship them from public/.
 * Set CHROME_PATH if Chrome/Edge is not in a standard location.
 */
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { execFile } from 'node:child_process';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { promisify } from 'node:util';
import { join, extname, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const pkgDir = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = join(pkgDir, 'out');
const publicDir = join(pkgDir, 'public');

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

const chrome = CHROME_CANDIDATES.find((p) => existsSync(p));
if (!chrome) throw new Error('Chrome/Edge not found — set CHROME_PATH.');
if (!existsSync(join(outDir, 'cv.html'))) throw new Error('out/cv.html missing — run the build first.');

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
};

// Minimal static server for out/ (maps /cv → cv.html like the Cloudflare asset server).
const server = createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  for (const candidate of [path, `${path}.html`, join(path, 'index.html')]) {
    const file = join(outDir, candidate);
    if (!file.startsWith(outDir)) break;
    try {
      if ((await stat(file)).isFile()) {
        res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
        res.end(await readFile(file));
        return;
      }
    } catch {
      /* try next candidate */
    }
  }
  res.writeHead(404).end('Not found');
});

await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;

// Async on purpose: a sync spawn would block this process's event loop, so the server above
// could never answer Chrome. A throwaway profile keeps it apart from any Chrome already open.
const profileDir = await mkdtemp(join(tmpdir(), 'cv-pdf-chrome-'));
const run = (args) =>
  promisify(execFile)(
    chrome,
    [
      '--headless=new',
      `--user-data-dir=${profileDir}`,
      '--no-first-run',
      '--disable-gpu',
      '--hide-scrollbars',
      '--virtual-time-budget=5000',
      ...args,
    ],
    { timeout: 60_000 },
  );

try {
  const pdf = join(publicDir, 'salman-bukhari-cv.pdf');
  await run(['--no-pdf-header-footer', '--print-to-pdf-no-header', `--print-to-pdf=${pdf}`, `${base}/cv`]);
  console.log('✓', pdf);

  const png = join(publicDir, 'og-image.png');
  await run(['--window-size=1200,630', '--force-device-scale-factor=1', `--screenshot=${png}`, `${base}/og`]);
  console.log('✓', png);
} finally {
  server.close();
  await rm(profileDir, { recursive: true, force: true }).catch(() => {});
}
