// dbtest-volumes (Lane VOLUMES-UI, 05.12.2026): a Node app that keeps data, for the Volumes tab on the dev Void.
// Each start appends a line to $APP_DATA_DIR/starts.log (the app's own store, /app-data). POST /api/fill?mib=N
// writes N MiB to $APP_DATA_DIR/fill.bin. If /data exists (a declared volume), it does the same there.
// GET /api/state says what each directory holds. It forks `node --version` once, so the build takes the Node lane.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

let nodeVersion = 'unknown';
try { nodeVersion = execFileSync(process.execPath, ['--version']).toString().trim(); } catch {}

const dirs = { appData: process.env.APP_DATA_DIR || '/app-data', volume: '/data' };
function writable(dir) { try { fs.accessSync(dir, fs.constants.W_OK); return true; } catch { return false; } }
function usage(dir) {
  let bytes = 0, files = 0;
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p); else if (e.isFile()) { bytes += fs.statSync(p).size; files += 1; } } };
  try { walk(dir); return { bytes, files }; } catch (e) { return { error: String(e.code || e) }; }
}
const at = new Date().toISOString();
for (const dir of Object.values(dirs)) if (writable(dir)) fs.appendFileSync(path.join(dir, 'starts.log'), at + '\n');
function state() {
  const out = { node: nodeVersion, cwd: process.cwd(), env: { APP_DATA_DIR: process.env.APP_DATA_DIR || null, LILY_DATA_DIR: process.env.LILY_DATA_DIR || null } };
  for (const [k, dir] of Object.entries(dirs)) {
    const log = path.join(dir, 'starts.log');
    out[k] = { dir, exists: fs.existsSync(dir), writable: writable(dir), starts: fs.existsSync(log) ? fs.readFileSync(log, 'utf8').trim().split('\n').length : 0, ...usage(dir) };
  }
  return out;
}
http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/fill' && req.method === 'POST') {
    const mib = Math.min(Number(url.searchParams.get('mib')) || 1, 64);
    for (const dir of Object.values(dirs)) if (writable(dir)) fs.writeFileSync(path.join(dir, 'fill.bin'), Buffer.alloc(mib << 20, 7));
  }
  res.writeHead(200, { 'content-type': 'application/json' });
  res.end(JSON.stringify(state()));
}).listen(Number(process.env.PORT) || 3000, () => console.log('dbtest-volumes listening', JSON.stringify(state())));
