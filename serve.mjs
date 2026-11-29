// Kullanım: node serve.mjs  →  siteyi http://localhost:8080 adresinde açar (PORT=9000 node serve.mjs ile port değişir).
// Neden gerekli: sayfalar <script type="module"> kullanıyor; tarayıcılar bunu dosya olarak (file://) açılan sayfalarda engeller.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = resolve(fileURLToPath(new URL('.', import.meta.url))); // betiğin klasörü: nereden çalıştırırsan çalıştır
const port = Number(process.env.PORT) || 8080;
const TUR = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.ico': 'image/x-icon',
};

createServer(async (istek, yanit) => {
  try {
    let yol = decodeURIComponent(new URL(istek.url, 'http://x').pathname);
    if (yol.endsWith('/')) yol += 'index.html';
    const dosya = resolve(join(kok, yol));
    if (dosya !== kok && !dosya.startsWith(kok + sep)) { yanit.writeHead(403); return yanit.end('yasak'); }
    const veri = await readFile(dosya);
    yanit.writeHead(200, { 'Content-Type': TUR[extname(dosya)] ?? 'application/octet-stream' });
    yanit.end(veri);
  } catch {
    yanit.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    yanit.end('Sayfa yok');
  }
}).listen(port, () => console.log(`Site açık: http://localhost:${port}  (durdurmak için Ctrl+C)`));
