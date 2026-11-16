import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(fileURLToPath(import.meta.url));
const allowed = new Set([
  'index.html',
  'styles.css',
  'content.js',
  'app.js',
  'favicon.svg',
  '404.html',
  'robots.txt',
]);
const types = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain',
};
const port = Number(process.env.PORT || 4173);
http
  .createServer(async (req, res) => {
    const name = new URL(req.url, 'http://localhost').pathname.slice(1) || 'index.html';
    const found = allowed.has(name);
    try {
      const body = await readFile(path.join(root, found ? name : '404.html'));
      res.writeHead(found ? 200 : 404, {
        'content-type': `${types[path.extname(found ? name : '404.html')]} ; charset=utf-8`,
      });
      res.end(body);
    } catch {
      res.writeHead(500);
      res.end('Unable to load documentation');
    }
  })
  .listen(port, '127.0.0.1', () => console.log(`Rizzoto docs: http://127.0.0.1:${port}`));
