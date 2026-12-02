const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 3000;
const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'text/javascript; charset=UTF-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const ROOT_DIR = path.resolve(__dirname);
const PROTECTED_FILES = new Set(['deploy.md', 'credentials.json', 'server.js']);
const PROTECTED_EXTENSIONS = new Set(['.token', '.key', '.pem', '.secret', '.env']);

const SECURITY_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; script-src 'self'; frame-ancestors 'none';"
};

function isProtectedRequest(cleanPath) {
  const segments = cleanPath.split('/').filter(Boolean);
  for (const segment of segments) {
    if (segment.startsWith('.')) return true;
  }
  const baseName = segments.length ? segments[segments.length - 1].toLowerCase() : '';
  if (PROTECTED_FILES.has(baseName) || baseName.startsWith('.env')) return true;
  return PROTECTED_EXTENSIONS.has(path.extname(baseName));
}

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain', Allow: 'GET, HEAD' });
    res.end('405 Method Not Allowed');
    return;
  }

  let reqPath;
  try {
    reqPath = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    res.writeHead(400, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
    res.end('400 Bad Request');
    return;
  }

  if (reqPath === '/') reqPath = '/index.html';

  const filePath = path.resolve(ROOT_DIR, '.' + reqPath);
  const relPath = path.relative(ROOT_DIR, filePath);

  // Security: prevent directory traversal outside ROOT_DIR
  if (relPath.startsWith('..') || path.isAbsolute(relPath)) {
    res.writeHead(403, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  // Security: block unauthorized access to deploy.md, tokens, dotfiles, and server internals
  if (isProtectedRequest(reqPath)) {
    res.writeHead(403, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
    res.end('403 Forbidden: Protected Resource');
    return;
  }

  fs.readFile(filePath, (err, content) => {
    if (err) {
      if (err.code === 'ENOENT' || err.code === 'EISDIR') {
        res.writeHead(404, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
        res.end('404 Not Found');
      } else {
        res.writeHead(500, { ...SECURITY_HEADERS, 'Content-Type': 'text/plain' });
        res.end('500 Server Error');
      }
    } else {
      const ext = path.extname(filePath).toLowerCase();
      const contentType = MIME_TYPES[ext] || 'application/octet-stream';
      res.writeHead(200, { ...SECURITY_HEADERS, 'Content-Type': contentType });
      res.end(req.method === 'HEAD' ? undefined : content);
    }
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`[Engineered Precision] Portfolio running locally at http://localhost:${PORT}`);
});
