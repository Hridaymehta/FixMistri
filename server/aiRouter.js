import { getAiConfig } from './env.js';
import {
  chatWithCometApi,
  diagnoseWithCometApi,
  UpstreamAiError,
} from './cometApi.js';

const MAX_BODY_BYTES = 64 * 1024;

function sendJson(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    let totalBytes = 0;

    req.on('data', (chunk) => {
      totalBytes += chunk.length;
      if (totalBytes > MAX_BODY_BYTES) {
        reject(new UpstreamAiError('Request payload too large', 413));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      if (chunks.length === 0) {
        resolve({});
        return;
      }
      try {
        const raw = Buffer.concat(chunks).toString('utf8');
        resolve(JSON.parse(raw));
      } catch {
        reject(new UpstreamAiError('Invalid JSON request body', 400));
      }
    });

    req.on('error', (err) => {
      reject(new UpstreamAiError(`Request stream error: ${err.message}`, 400));
    });
  });
}

/**
 * Shared HTTP API handler used by Vite dev/preview middleware and production Node server.
 * Returns true if the request targeted /api/* and was handled.
 */
export async function handleApiRequest(req, res, envOverride = {}) {
  const pathname = (req.url || '/').split('?')[0];
  if (!pathname.startsWith('/api/')) {
    return false;
  }

  const config = getAiConfig(envOverride);

  if (pathname === '/api/health') {
    if (req.method !== 'GET') {
      sendJson(res, 405, { error: 'Method not allowed' });
      return true;
    }
    sendJson(res, 200, {
      ok: true,
      configured: Boolean(config.apiKey),
      model: config.model,
    });
    return true;
  }

  if (req.method !== 'POST') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return true;
  }

  try {
    const body = await readJsonBody(req);

    if (pathname === '/api/diagnose') {
      const symptom = typeof body?.symptom === 'string' ? body.symptom.trim() : '';
      if (symptom.length < 3 || symptom.length > 1500) {
        sendJson(res, 400, {
          error: 'Symptom description must be between 3 and 1500 characters.',
        });
        return true;
      }

      const result = await diagnoseWithCometApi(symptom, config);
      sendJson(res, 200, result);
      return true;
    }

    if (pathname === '/api/chat') {
      const message = typeof body?.message === 'string' ? body.message.trim() : '';
      if (!message || message.length > 2000) {
        sendJson(res, 400, {
          error: 'Message must be between 1 and 2000 characters.',
        });
        return true;
      }

      const result = await chatWithCometApi(
        { message, history: body?.history },
        config
      );
      sendJson(res, 200, result);
      return true;
    }

    sendJson(res, 404, { error: 'API endpoint not found' });
    return true;
  } catch (err) {
    const statusCode = err instanceof UpstreamAiError ? err.statusCode : 500;
    sendJson(res, statusCode, {
      error: err?.message || 'Unexpected AI service error',
      fallbackRecommended: statusCode >= 500,
    });
    return true;
  }
}
