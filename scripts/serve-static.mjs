// Local preview of the export. Binds to localhost only.
import { createServer } from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';
const root = resolve('out');
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.txt': 'text/plain; charset=utf-8', '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.json': 'application/json', '.xml': 'application/xml', '.png': 'image/png', '.woff2': 'font/woff2', '.woff': 'font/woff' };
createServer(async (req, res) => {
  if (!['GET','HEAD'].includes(req.method)) { res.writeHead(405).end(); return; }
  let code = 200;
  let file = resolve(root, '404.html');
  try {
    const url = new URL(req.url, 'http://localhost');
    const requested = resolve(root, '.' + decodeURIComponent(url.pathname));
    if (requested !== root && !requested.startsWith(root + sep)) { res.writeHead(400).end(); return; }
    const info = await stat(requested);
    if (info.isDirectory() && !url.pathname.endsWith('/')) {
      res.writeHead(308, { location: url.pathname + '/' + url.search }).end(); return;
    }
    file = info.isDirectory() ? resolve(requested, 'index.html') : requested;
    await stat(file);
  } catch { code = 404; file = resolve(root, '404.html'); }
  res.writeHead(code, { 'content-type': mime[extname(file)] || 'application/octet-stream' });
  if (req.method === 'HEAD') { res.end(); return; }
  const stream = createReadStream(file);
  stream.on('error', () => res.end());
  stream.pipe(res);
}).listen(Number(process.env.PORT || 3000), '127.0.0.1', () => console.log('Preview: http://127.0.0.1:' + (process.env.PORT || 3000)));
