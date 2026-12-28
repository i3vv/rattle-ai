import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import worker from './index.js';

// Mirrors the production setup: static assets in dist/ (the built docs) are
// served first, everything else goes to the Worker. Run "npm run build" first.
const DIST = fileURLToPath(new URL('../dist', import.meta.url));
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.xml': 'application/xml; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.wasm': 'application/wasm',
};

async function readAsset(pathname) {
  const rel = normalize(decodeURIComponent(pathname));
  if (rel.includes('..')) return null;
  const file = join(DIST, rel.endsWith('/') ? rel + 'index.html' : rel);
  try {
    if (!(await stat(file)).isFile()) return null;
    return new Response(await readFile(file), {
      headers: { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' },
    });
  } catch {
    return null;
  }
}

const env = {
  ASSETS: {
    fetch: async (input) =>
      (await readAsset(new URL(input.url ?? input).pathname)) ??
      new Response('Not Found', { status: 404 }),
  },
};

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://' + (req.headers.host || '127.0.0.1:8787'));
    const webReq = new Request(url, {
      method: req.method,
      headers: req.headers,
    });

    const workerRes =
      (await readAsset(url.pathname)) ?? (await worker.fetch(webReq, env, {}));

    res.statusCode = workerRes.status;
    workerRes.headers.forEach((val, key) => {
      res.setHeader(key, val);
    });

    const body = await workerRes.arrayBuffer();
    res.end(Buffer.from(body));
  } catch (err) {
    res.statusCode = 500;
    res.end('Internal Server Error: ' + err.message);
  }
});

const PORT = process.env.PORT || 8787;
server.listen(PORT, () => {
  console.log('Local dev server listening at http://127.0.0.1:' + PORT);
});
