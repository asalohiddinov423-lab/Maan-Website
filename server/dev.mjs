// Mahalliy sinov serveri: sayt + /api/lead (port: PORT yoki 5173). Ishga tushirish: node server/dev.mjs
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleLead } from './lead-core.mjs';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.dirname(here);
const PORT = Number(process.env.PORT) || 5173;
const env = {};
try {
  for (const line of fs.readFileSync(path.join(here, '.env'), 'utf8').split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith('#')) env[m[1]] = m[2];
  }
} catch { console.warn('server/.env topilmadi: so‘rovlar Telegramga ketmaydi'); }

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };
const BLOCK = /^\/(server|src|_originals|_tmp|reference-images|\.claude)(\/|$)|\/\.(env|git)/;

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/api/lead') {
    if (req.method !== 'POST') { res.writeHead(405); return res.end(); }
    let raw = '';
    for await (const c of req) { raw += c; if (raw.length > 20000) { res.writeHead(413); return res.end(); } }
    let body = {}; try { body = JSON.parse(raw); } catch {}
    const r = await handleLead(body, env, req.socket.remoteAddress || '');
    res.writeHead(r.status, { 'content-type': 'application/json' });
    return res.end(JSON.stringify(r.json));
  }
  let p = decodeURIComponent(u.pathname);
  const notFound = () => {
    const page = path.join(root, '404.html');
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' });
    res.end(fs.existsSync(page) ? fs.readFileSync(page) : 'Not found');
  };
  if (BLOCK.test(p) || p.includes('..')) return notFound();
  let f = path.join(root, p);
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) {
    if (!p.endsWith('/')) { res.writeHead(301, { location: p + '/' + u.search }); return res.end(); }
    f = path.join(f, 'index.html');
  }
  if (!fs.existsSync(f)) return notFound();
  res.writeHead(200, { 'content-type': TYPES[path.extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
  fs.createReadStream(f).pipe(res);
}).listen(PORT, '127.0.0.1', () => console.log('http://localhost:' + PORT));
