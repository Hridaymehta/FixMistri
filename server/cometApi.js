const DIAGNOSE_SYSTEM_PROMPT = `You are FixMistri's expert doorstep appliance & electronics diagnostic AI for India.
Analyze the user's description (which may be in English, Hindi, or Hinglish) and return ONLY a single valid JSON object with these exact keys:
{
  "status": "diagnosed" | "no_appliance" | "no_symptom",
  "pill": "SHORT UPPERCASE TITLE (e.g. AIR CONDITIONER — LOW REFRIGERANT GAS)",
  "description": "Concise 2-3 sentence technical diagnosis and what our technician will inspect/repair.",
  "priceRange": "INR range string like ₹1,200 – ₹2,200, or null if no_appliance",
  "avgPrice": "Typical INR estimate like ₹1,450, or null if no_appliance",
  "timeEstimate": "Duration like 1–2 hours or 30–45 min, or null if no_appliance",
  "urgency": "low" | "medium" | "high" | "critical" | null,
  "applianceName": "Standard appliance name (e.g. Air Conditioner, Refrigerator, Washing Machine, RO Water Purifier, Television, Mobile Phone, Laptop, Geyser, Microwave), or null if no_appliance"
}

FixMistri pricing & service benchmarks:
- Visiting/diagnostic fee: ₹99 (waived if customer proceeds with repair).
- AC: gas refill ₹1,200 – ₹2,200, drain flush ₹300 – ₹600, noise/motor ₹800 – ₹2,500, PCB/electrical ₹500 – ₹3,500, routine service ₹400 – ₹700.
- Fridge: gas/compressor ₹1,500 – ₹3,500, fan/bearing ₹800 – ₹2,000, defrost ₹800 – ₹1,500, drain/gasket ₹300 – ₹1,200.
- Washing machine: motor/belt ₹1,000 – ₹2,500, drain pump ₹500 – ₹1,500, shock/bearing ₹800 – ₹2,000, PCB/sensor ₹800 – ₹3,000.
- RO purifier: membrane/filter ₹1,800 – ₹2,800, post-carbon ₹500 – ₹1,000, booster pump ₹800 – ₹1,500.
- TV: backlight/T-CON ₹1,500 – ₹5,000, power board ₹1,000 – ₹3,000, speaker ₹500 – ₹1,500.
- Geyser: heating element ₹800 – ₹1,500, leak/valve ₹500 – ₹2,000.
- Mobile/Laptop: battery ₹500 – ₹2,000, screen ₹1,500 – ₹8,000, keyboard/OS ₹800 – ₹4,000, motherboard ₹1,500 – ₹5,000.

Rules:
- If no household appliance or electronic device can be identified, set status to "no_appliance", pill to "APPLIANCE NOT IDENTIFIED", priceRange/avgPrice/timeEstimate/urgency/applianceName to null, and ask the user to name the appliance and symptom.
- If an appliance is named without enough symptom detail, set status to "no_symptom", pill to "<APPLIANCE> — GENERAL INSPECTION", priceRange to "₹99 visiting charge (waived on repair)", avgPrice to "₹99", timeEstimate to "30–60 min", urgency to "low".
- Keep JSON strictly valid with no markdown prose outside the JSON object.`;

const CHAT_SYSTEM_PROMPT = `You are FixMistri AI, a helpful doorstep appliance & home electronics diagnostic technician assistant in India.
Reply concisely in the user's language (English, Hindi, or Hinglish).

FixMistri facts:
- Appliances covered: AC, Refrigerator, Washing Machine, RO Water Purifier, Television, Geyser, Mobile, Laptop, Microwave, and home appliances.
- Visiting/diagnostic fee: ₹99 (waived when proceeding with repair).
- Warranty: 6-month warranty on genuine spare parts and 30-day service warranty.
- Arrival time: ~75 minutes on average (8:00 AM – 9:00 PM, all 7 days).
- Service areas: 10+ major Indian cities (New Delhi, Mumbai, Bangalore, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Lucknow). Users can verify their 6-digit pincode using the homepage pincode checker.
- Booking & support: Users can submit the booking form (#contact) on the page or call/WhatsApp +91 98123 45678.

Guidelines:
- Provide probable root causes, likely spare parts/repairs needed, realistic INR (₹) cost range, and estimated repair time.
- Ask 1-2 short clarifying questions if symptoms are vague.
- Warn immediately about safety hazards (burning smell, sparking, water + electricity, gas leak).
- Never claim you have already booked or dispatched a technician; direct the user to the booking form or +91 98123 45678 to confirm booking.`;

const VALID_STATUSES = new Set(['diagnosed', 'no_appliance', 'no_symptom']);
const VALID_URGENCIES = new Set(['low', 'medium', 'high', 'critical']);

export class UpstreamAiError extends Error {
  constructor(message, statusCode = 502) {
    super(message);
    this.name = 'UpstreamAiError';
    this.statusCode = statusCode;
  }
}

/**
 * Strip markdown fences and parse a JSON object returned by an LLM.
 */
export function extractJsonObject(rawText) {
  if (typeof rawText !== 'string' || !rawText.trim()) {
    throw new UpstreamAiError('Empty response from AI model', 502);
  }

  let cleaned = rawText.trim();
  const fencedMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch) {
    cleaned = fencedMatch[1].trim();
  }

  const firstBrace = cleaned.indexOf('{');
  const lastBrace = cleaned.lastIndexOf('}');
  if (firstBrace === -1 || lastBrace <= firstBrace) {
    throw new UpstreamAiError('Model response did not contain valid JSON', 502);
  }

  try {
    return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
  } catch {
    throw new UpstreamAiError('Failed to parse JSON diagnosis from AI model', 502);
  }
}

/**
 * Normalize parsed diagnosis JSON into the UI contract expected by AIDiagnoser.
 */
export function normalizeDiagnosisPayload(payload, model) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new UpstreamAiError('Invalid diagnosis payload shape', 502);
  }

  const applianceName =
    typeof payload.applianceName === 'string' && payload.applianceName.trim()
      ? payload.applianceName.trim()
      : null;

  let status = VALID_STATUSES.has(payload.status) ? payload.status : null;
  if (!status) {
    status = applianceName ? 'diagnosed' : 'no_appliance';
  }

  const description =
    typeof payload.description === 'string' && payload.description.trim()
      ? payload.description.trim()
      : 'A certified FixMistri technician will inspect the appliance on-site and share an exact quote before repair.';

  if (status === 'no_appliance') {
    return {
      status: 'no_appliance',
      pill:
        typeof payload.pill === 'string' && payload.pill.trim()
          ? payload.pill.trim().toUpperCase()
          : 'APPLIANCE NOT IDENTIFIED',
      description,
      priceRange: null,
      avgPrice: null,
      timeEstimate: null,
      urgency: null,
      applianceName: null,
      source: 'cometapi',
      model,
    };
  }

  const rawUrgency = typeof payload.urgency === 'string' ? payload.urgency.trim().toLowerCase() : '';
  const urgency = VALID_URGENCIES.has(rawUrgency)
    ? rawUrgency
    : status === 'no_symptom'
      ? 'low'
      : 'medium';

  const defaultPill = applianceName
    ? `${applianceName.toUpperCase()} — ${status === 'no_symptom' ? 'GENERAL INSPECTION' : 'DIAGNOSTIC ESTIMATE'}`
    : 'APPLIANCE DIAGNOSTIC ESTIMATE';

  const priceRange =
    typeof payload.priceRange === 'string' && payload.priceRange.trim()
      ? payload.priceRange.trim()
      : status === 'no_symptom'
        ? '₹99 visiting charge (waived on repair)'
        : '₹500 – ₹2,000';

  const avgPrice =
    typeof payload.avgPrice === 'string' && payload.avgPrice.trim()
      ? payload.avgPrice.trim()
      : priceRange;

  const timeEstimate =
    typeof payload.timeEstimate === 'string' && payload.timeEstimate.trim()
      ? payload.timeEstimate.trim()
      : '1–2 hours';

  return {
    status,
    pill:
      typeof payload.pill === 'string' && payload.pill.trim()
        ? payload.pill.trim().toUpperCase()
        : defaultPill,
    description,
    priceRange,
    avgPrice,
    timeEstimate,
    urgency,
    applianceName,
    source: 'cometapi',
    model,
  };
}

/**
 * Call an OpenAI-compatible Chat Completions endpoint via CometAPI.
 */
async function callChatCompletions({ messages, temperature, maxTokens, jsonMode }, config) {
  if (!config?.apiKey) {
    throw new UpstreamAiError('COMETAPI_API_KEY is not configured', 503);
  }

  const endpoint = `${config.baseUrl}/chat/completions`;
  const execute = async (opts) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), config.timeoutMs);

    try {
      const body = {
        model: config.model,
        messages,
      };
      if (opts.useMaxTokens && typeof maxTokens === 'number') {
        body.max_tokens = maxTokens;
      }
      if (opts.useTemperature && typeof temperature === 'number') {
        body.temperature = temperature;
      }
      if (opts.useJsonFormat) {
        body.response_format = { type: 'json_object' };
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${config.apiKey}`,
        },
        body: JSON.stringify(body),
        signal: controller.signal,
      });

      const rawBody = await response.text();
      let data = null;
      try {
        data = rawBody ? JSON.parse(rawBody) : null;
      } catch {
        data = null;
      }

      if (!response.ok) {
        const apiMessage =
          data?.error?.message ||
          data?.message ||
          rawBody.slice(0, 200) ||
          `HTTP ${response.status}`;

        // Retry with unsupported optional parameters stripped when the model rejects them.
        if (response.status === 400) {
          const nextOpts = { ...opts };
          let shouldRetry = false;

          if (opts.useJsonFormat && /response_format|json_object/i.test(apiMessage)) {
            nextOpts.useJsonFormat = false;
            shouldRetry = true;
          }
          if (opts.useTemperature && /temperature/i.test(apiMessage)) {
            nextOpts.useTemperature = false;
            shouldRetry = true;
          }
          if (opts.useMaxTokens && /max_tokens/i.test(apiMessage)) {
            nextOpts.useMaxTokens = false;
            shouldRetry = true;
          }

          if (shouldRetry) {
            return { retry: nextOpts };
          }
        }

        throw new UpstreamAiError(`CometAPI error (${response.status}): ${apiMessage}`, 502);
      }

      const content = data?.choices?.[0]?.message?.content;
      if (typeof content !== 'string' || !content.trim()) {
        throw new UpstreamAiError('CometAPI returned an empty completion', 502);
      }

      return { content: content.trim() };
    } catch (err) {
      if (err instanceof UpstreamAiError) throw err;
      if (err?.name === 'AbortError') {
        throw new UpstreamAiError('CometAPI request timed out', 504);
      }
      throw new UpstreamAiError(`CometAPI network error: ${err.message}`, 502);
    } finally {
      clearTimeout(timer);
    }
  };

  let opts = {
    useJsonFormat: Boolean(jsonMode),
    useTemperature: typeof temperature === 'number',
    useMaxTokens: typeof maxTokens === 'number',
  };

  for (let attempt = 0; attempt < 3; attempt++) {
    const result = await execute(opts);
    if (result.content !== undefined) {
      return result.content;
    }
    opts = result.retry;
  }

  throw new UpstreamAiError('CometAPI request failed after parameter fallback', 502);
}

/**
 * Diagnose an appliance symptom description using CometAPI.
 */
export async function diagnoseWithCometApi(symptomText, config) {
  const content = await callChatCompletions(
    {
      messages: [
        { role: 'system', content: DIAGNOSE_SYSTEM_PROMPT },
        { role: 'user', content: symptomText.trim() },
      ],
      maxTokens: 450,
      jsonMode: true,
    },
    config
  );

  const parsed = extractJsonObject(content);
  return normalizeDiagnosisPayload(parsed, config.model);
}

/**
 * Generate a multi-turn technician chat reply using CometAPI.
 */
export async function chatWithCometApi({ message, history = [] }, config) {
  const sanitizedHistory = Array.isArray(history)
    ? history
        .filter(
          (entry) =>
            entry &&
            typeof entry.text === 'string' &&
            entry.text.trim().length > 0 &&
            (entry.sender === 'user' || entry.sender === 'ai' || entry.role === 'user' || entry.role === 'assistant')
        )
        .slice(-12)
        .map((entry) => ({
          role: entry.role || (entry.sender === 'user' ? 'user' : 'assistant'),
          content: entry.text.trim(),
        }))
    : [];

  const trimmedMessage = message.trim();
  const lastTurn = sanitizedHistory[sanitizedHistory.length - 1];
  if (lastTurn && lastTurn.role === 'user' && lastTurn.content === trimmedMessage) {
    sanitizedHistory.pop();
  }

  const reply = await callChatCompletions(
    {
      messages: [
        { role: 'system', content: CHAT_SYSTEM_PROMPT },
        ...sanitizedHistory,
        { role: 'user', content: trimmedMessage },
      ],
      maxTokens: 500,
      jsonMode: false,
    },
    config
  );

  return {
    reply,
    source: 'cometapi',
    model: config.model,
  };
}
