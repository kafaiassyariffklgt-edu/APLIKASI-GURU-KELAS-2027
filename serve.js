// Pelayan statik untuk Apps Guru (Buku RPH PWA). Port lalai: 3757 (ubah dengan env PORT).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = parseInt(process.env.PORT, 10) || 3757;
const ROOT = __dirname;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.csv': 'text/csv; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.gs': 'text/plain; charset=utf-8',
  '.zip': 'application/zip',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

function serveFile(filePath, res, req) {
  fs.readFile(filePath, (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const type = MIME[path.extname(filePath).toLowerCase()] || 'application/octet-stream';
    if (req.method === 'HEAD') { res.writeHead(200, { 'Content-Type': type }); return res.end(); }
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  });
}

function serveDir(dirPath, res, req) {
  fs.readFile(path.join(dirPath, 'index.html'), (err, data) => {
    if (err) { res.writeHead(404); return res.end('Not found'); }
    const type = 'text/html; charset=utf-8';
    if (req.method === 'HEAD') { res.writeHead(200, { 'Content-Type': type }); return res.end(); }
    res.writeHead(200, { 'Content-Type': type });
    res.end(data);
  });
}

const server = http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
  catch { res.writeHead(400); return res.end('Bad request'); }
  let rel = pathname.split('?')[0];
  if (rel.length > 1 && rel.endsWith('/')) rel += 'index.html';
  const filePath = path.join(ROOT, rel);
  if (filePath !== ROOT && !filePath.startsWith(ROOT + path.sep)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(filePath, (err, st) => {
    if (err) return serveFile(filePath, res, req);
    if (st.isDirectory()) return serveDir(filePath, res, req);
    serveFile(filePath, res, req);
  });
});

server.on('error', err => {
  if (err.code === 'EADDRINUSE') {
    console.error('Port ' + PORT + ' sudah digunakan. Tutup aplikasi lain atau jalankan dengan PORT lain, cth: set PORT=3758 && node serve.js');
  } else {
    console.error(err.message);
  }
  process.exit(1);
});

server.listen(PORT, () => console.log('Server: http://localhost:' + PORT));
