import { diagnose, getChatResponse } from '../engine/diagnosisEngine.js';

const CLIENT_TIMEOUT_MS = 16000;

function createRequestSignal(externalSignal) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(new Error('Request timed out')), CLIENT_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort(externalSignal.reason);
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort(externalSignal.reason);
    } else {
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }
  }

  return {
    signal: controller.signal,
    cleanup: () => {
      clearTimeout(timer);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    },
  };
}

/**
 * Request an AI appliance diagnosis via backend proxy, falling back to the local rule engine.
 */
export async function requestDiagnosis(symptom, { signal: externalSignal } = {}) {
  const trimmed = typeof symptom === 'string' ? symptom.trim() : '';
  if (trimmed.length < 3) return null;

  const { signal, cleanup } = createRequestSignal(externalSignal);

  try {
    const response = await fetch('/api/diagnose', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ symptom: trimmed }),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Proxy returned HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data || typeof data.pill !== 'string' || typeof data.description !== 'string') {
      throw new Error('Malformed diagnosis response');
    }

    return {
      ...data,
      source: data.source || 'cometapi',
      isFallback: false,
    };
  } catch (err) {
    if (externalSignal?.aborted) {
      throw err;
    }
    const localResult = diagnose(trimmed);
    return localResult
      ? { ...localResult, source: 'local-engine', isFallback: true }
      : null;
  } finally {
    cleanup();
  }
}

/**
 * Request an AI chat reply via backend proxy, falling back to the local rule engine.
 */
export async function requestChatReply(message, history = [], { signal: externalSignal } = {}) {
  const trimmed = typeof message === 'string' ? message.trim() : '';
  if (!trimmed) {
    return {
      reply: getChatResponse('', history),
      source: 'local-engine',
      isFallback: true,
    };
  }

  const { signal, cleanup } = createRequestSignal(externalSignal);

  try {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: trimmed,
        history: Array.isArray(history) ? history.slice(-12) : [],
      }),
      signal,
    });

    if (!response.ok) {
      throw new Error(`Proxy returned HTTP ${response.status}`);
    }

    const data = await response.json();
    if (!data || typeof data.reply !== 'string' || !data.reply.trim()) {
      throw new Error('Malformed chat response');
    }

    return {
      reply: data.reply.trim(),
      source: data.source || 'cometapi',
      model: data.model || null,
      isFallback: false,
    };
  } catch (err) {
    if (externalSignal?.aborted) {
      throw err;
    }
    return {
      reply: getChatResponse(trimmed, history),
      source: 'local-engine',
      model: null,
      isFallback: true,
    };
  } finally {
    cleanup();
  }
}
