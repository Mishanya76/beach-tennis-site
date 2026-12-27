/* Локальный статический сервер для теста админки.
 * Запуск: node local-server.js   (по умолчанию http://localhost:8000)
 * Читает .env и отдаёт токен только на /__local-env при обращении с localhost,
 * чтобы админка могла войти автоматически без вставки PAT в браузере.
 * На GitHub Pages этого эндпоинта нет — токен никогда не публикуется.
 */
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 8000;
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);

function parseEnv(file) {
  const result = {};
  let text = '';
  try { text = fs.readFileSync(file, 'utf8'); } catch { return result; }
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const m = line.match(/^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (!m) continue;
    let val = m[2].trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    } else {
      val = val.replace(/\s+#.*$/, '').trim();
    }
    result[m[1]] = val;
  }
  return result;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.mp4': 'video/mp4',
  '.txt': 'text/plain; charset=utf-8'
};

function isLocal(req) {
  const host = (req.headers.host || '').split(':')[0].toLowerCase();
  return LOCAL_HOSTS.has(host) || LOCAL_HOSTS.has('[' + host + ']');
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const pathname = decodeURIComponent(url.pathname);

  // Токен отдаётся только локально и только по этому служебному пути
  if (pathname === '/__local-env') {
    if (!isLocal(req)) { res.writeHead(403); res.end('Forbidden'); return; }
    const env = parseEnv(path.join(ROOT, '.env'));
    res.writeHead(200, {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex'
    });
    res.end(JSON.stringify({
      pat: env.GH_PAT || '',
      repoOwner: env.REPO_OWNER || '',
      repoName: env.REPO_NAME || ''
    }));
    return;
  }

  // Запрет доступа к .env и служебным файлам из браузера
  const base = path.basename(pathname);
  if (base === '.env' || base === '.env.local' || base === '.gitignore') {
    res.writeHead(403); res.end('Forbidden'); return;
  }

  let filePath = path.resolve(ROOT, '.' + pathname);
  if (!filePath.startsWith(ROOT + path.sep) && filePath !== ROOT) {
    res.writeHead(403); res.end('Forbidden'); return;
  }
  if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }
  if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store'
  });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Сайт: http://localhost:${PORT}/`);
  console.log(`Админка: http://localhost:${PORT}/admin/index.html`);
  console.log('Токен читается из .env (только для localhost).');
});
