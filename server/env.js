import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_BASE_URL = 'https://api.cometapi.com/v1';
const DEFAULT_MODEL = 'gpt-6.2-astra';
const DEFAULT_TIMEOUT_MS = 15000;

/**
 * Parse a .env file into key/value pairs without mutating process.env.
 */
export function parseDotEnvFile(filePath = path.resolve(process.cwd(), '.env')) {
  if (!fs.existsSync(filePath)) {
    return {};
  }

  const parsed = {};
  const raw = fs.readFileSync(filePath, 'utf8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const eqIndex = trimmed.indexOf('=');
    if (eqIndex <= 0) continue;

    const key = trimmed.slice(0, eqIndex).trim();
    let value = trimmed.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    parsed[key] = value;
  }

  return parsed;
}

/**
 * Resolve CometAPI configuration from process.env, optional Vite env, and .env file.
 */
export function getAiConfig(envOverride = {}) {
  const fileEnv = parseDotEnvFile();
  const readVar = (name) =>
    process.env[name] || envOverride[name] || fileEnv[name] || '';

  const baseUrl = (readVar('COMETAPI_BASE_URL') || DEFAULT_BASE_URL).replace(/\/+$/, '');
  const timeoutRaw = Number(readVar('COMETAPI_TIMEOUT_MS'));

  return {
    apiKey: readVar('COMETAPI_API_KEY').trim(),
    baseUrl,
    model: (readVar('COMETAPI_MODEL') || DEFAULT_MODEL).trim(),
    timeoutMs: Number.isFinite(timeoutRaw) && timeoutRaw > 0 ? timeoutRaw : DEFAULT_TIMEOUT_MS,
  };
}
