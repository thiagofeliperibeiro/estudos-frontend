const http = require('http');
const fs = require('fs');
const path = require('path');

const port = Number(process.argv[2] || 3130);
const root = path.resolve(__dirname, '..');

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function safePath(base, urlPath) {
  const normalized = path.normalize(path.join(base, urlPath));
  if (!normalized.startsWith(base)) return null;
  return normalized;
}

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  const requested = urlPath === '/' ? '/index.html' : urlPath;
  const absolute = safePath(root, requested);

  if (!absolute) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.readFile(absolute, (error, data) => {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }

    const ext = path.extname(absolute);
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-store'
    });
    res.end(data);
  });
});

server.listen(port, () => {
  console.log(`web-internals-lab em http://localhost:${port}`);
});
