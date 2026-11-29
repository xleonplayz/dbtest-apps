// dbtest-utf8 (B148, 29.11.2026): a Node app with a file under public/ whose name is UTF-8 in NFC
// (umlauts and CJK, as in nextjs-stresstest). GET /<name> serves the file, GET /api/files lists
// public/ with each name's UTF-8 bytes and whether it is NFC, GET /api/health says ok.
// It forks `node --version` once at start, so the build takes the Node lane (a process model).
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const PUBLIC = path.join(__dirname, 'public');
let nodeVersion = 'unknown';
try { nodeVersion = execFileSync(process.execPath, ['--version']).toString().trim(); } catch {}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (url.pathname === '/api/health') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({ ok: true, node: nodeVersion }));
  }
  if (url.pathname === '/api/files') {
    const files = fs.readdirSync(PUBLIC).map((name) => ({
      name, utf8: Buffer.from(name, 'utf8').toString('hex'), nfc: name === name.normalize('NFC'),
    }));
    res.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    return res.end(JSON.stringify({ files }));
  }
  const wanted = decodeURIComponent(url.pathname.slice(1));
  const file = path.join(PUBLIC, wanted);
  if (wanted && !wanted.includes('/') && file.startsWith(PUBLIC + path.sep) && fs.existsSync(file)) {
    res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8' });
    return res.end(fs.readFileSync(file));
  }
  res.writeHead(url.pathname === '/' ? 200 : 404, { 'content-type': 'text/plain; charset=utf-8' });
  res.end(url.pathname === '/' ? 'dbtest-utf8: GET /api/files, GET /<name>\n' : 'not found\n');
});
server.listen(Number(process.env.PORT) || 3000, () => console.log('dbtest-utf8 listening'));
