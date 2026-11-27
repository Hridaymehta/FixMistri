import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { getAiConfig, parseDotEnvFile } from './env.js';
import { handleApiRequest } from './aiRouter.js';

const DIST_DIR = path.resolve(process.cwd(), 'dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
};

function serveStaticFile(req, res) {
  if (!fs.existsSync(DIST_DIR)) {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('Build output not found. Run "npm run build" first.');
    return;
  }

  const rawPath = (req.url || '/').split('?')[0];
  const decodedPath = decodeURIComponent(rawPath);
  const safeRelative = decodedPath === '/' ? 'index.html' : decodedPath.replace(/^\/+/, '');
  let targetPath = path.resolve(DIST_DIR, safeRelative);

  if (!targetPath.startsWith(DIST_DIR)) {
    res.statusCode = 403;
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(targetPath) || fs.statSync(targetPath).isDirectory()) {
    targetPath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(targetPath).toLowerCase();
  res.statusCode = 200;
  res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
  fs.createReadStream(targetPath).pipe(res);
}

const fileEnv = parseDotEnvFile();
const port = Number(process.env.PORT || fileEnv.PORT || 3001);

const server = http.createServer(async (req, res) => {
  const handled = await handleApiRequest(req, res);
  if (handled) return;
  serveStaticFile(req, res);
});

server.listen(port, () => {
  const config = getAiConfig();
  console.log(
    `FixMistri server running on http://localhost:${port} (model: ${config.model}, API key: ${config.apiKey ? 'configured' : 'missing — local fallback active'})`
  );
});
