import { useState, useRef, useEffect } from 'react';
import { Clock, AlertTriangle, Sparkles, ShoppingBag } from 'lucide-react';
import { requestDiagnosis } from '../services/aiClient';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { useBooking } from '../context/bookingStore';

function parseEstimatedPrice(avgPrice, priceRange) {
  const source = avgPrice || priceRange || '';
  const match = source.replace(/,/g, '').match(/\d+/);
  const parsed = match ? Number(match[0]) : 99;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 99;
}

function inferCategoryId(applianceName = '') {
  const lower = applianceName.toLowerCase();
  if (lower.includes('air conditioner') || lower.includes('ac')) return 'ac';
  if (lower.includes('fridge') || lower.includes('refrigerator')) return 'fridge';
  if (lower.includes('washing')) return 'wm';
  if (lower.includes('ro') || lower.includes('purifier')) return 'ro';
  if (lower.includes('geyser') || lower.includes('heater')) return 'geyser';
  return 'electronics';
}

export default function AIDiagnoser() {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); // idle, thinking, complete
  const [result, setResult] = useState(null);
  const sectionRef = useScrollReveal();
  const abortControllerRef = useRef(null);
  const { addItem, setIsDrawerOpen } = useBooking();

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const analyze = async () => {
    const trimmed = input.trim();
    if (trimmed.length < 3) return;

    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    setStatus('thinking');
    setResult(null);

    try {
      const diagResult = await requestDiagnosis(trimmed, { signal: controller.signal });
      if (controller.signal.aborted) return;
      setResult(diagResult);
      setStatus(diagResult ? 'complete' : 'idle');
    } catch (err) {
      if (err?.name === 'AbortError' || controller.signal.aborted) return;
      setStatus('idle');
    }
  };

  const handleBookDiagnosis = () => {
    if (!result) return;
    const estimatedPrice = parseEstimatedPrice(result.avgPrice, result.priceRange);
    const slug = result.pill.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 32);

    addItem({
      id: `ai-${slug}`,
      categoryId: inferCategoryId(result.applianceName || result.pill),
      title: `AI Triage: ${result.pill}`,
      price: estimatedPrice,
      mrp: estimatedPrice,
      duration: result.timeEstimate || '1–2 hours',
      summary: result.description,
    });
    setIsDrawerOpen(true);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      analyze();
    }
  };

  const urgencyColors = {
    low: 'var(--green)',
    medium: 'var(--amber)',
    high: 'var(--red)',
    critical: 'var(--red)',
  };

  return (
    <section ref={sectionRef} className="scroll-reveal" id="diagnoser">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-kicker">Neural Diagnostics</span>
            <h2>Unsure what broke? Ask FixMistri AI</h2>
          </div>
          <p>
            Describe symptoms in Hindi, Hinglish, or English. Get probable causes, upfront INR estimates, and add the recommended visit directly to your booking bag.
          </p>
        </div>

        <div className="ai-diagnoser">
          <div className="ai-input-zone">
            <div className="ai-field">
              <label htmlFor="aiText">
                <Sparkles size={16} /> Describe what is broken
              </label>
              <textarea
                id="aiText"
                placeholder="e.g. My LG split AC is blowing warm air and making a vibrating sound..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
              />
            </div>
            <button
              type="button"
              className="btn btn-solid"
              onClick={analyze}
              disabled={status === 'thinking' || input.trim().length < 3}
              style={{
                width: '100%',
                padding: '14px',
                fontSize: '0.96rem',
                opacity: input.trim().length < 3 ? 0.6 : 1,
              }}
            >
              {status === 'thinking' ? 'Analyzing symptoms...' : 'Run Neural Diagnostics →'}
            </button>
            <p style={{ marginTop: '14px', fontSize: '0.8rem', color: 'var(--ink-soft)' }}>
              Quick prompts:{' '}
              <button
                type="button"
                onClick={() => setInput('AC not cooling and compressor turns off after 5 mins')}
                style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', textDecoration: 'underline', padding: 0, font: 'inherit', cursor: 'pointer' }}
              >
                &quot;AC not cooling&quot;
              </button>
              {', '}
              <button
                type="button"
                onClick={() => setInput('Refrigerator freezer freezing but lower fridge warm')}
                style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', textDecoration: 'underline', padding: 0, font: 'inherit', cursor: 'pointer' }}
              >
                &quot;Fridge warm&quot;
              </button>
              {', '}
              <button
                type="button"
                onClick={() => setInput('RO water purifier slow flow and beep alarm')}
                style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', textDecoration: 'underline', padding: 0, font: 'inherit', cursor: 'pointer' }}
              >
                &quot;RO slow flow&quot;
              </button>
            </p>
          </div>

          <div className="ai-output-zone">
            {(status === 'idle' || status === 'thinking') && (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div className={`neural-orb ${status === 'thinking' ? 'orb-active' : ''}`}>
                  <div className="orb-ring ring-1" />
                  <div className="orb-ring ring-2" />
                  <div className="orb-ring ring-3" />
                  <div className="orb-core" />
                </div>
                <p style={{ marginTop: '14px', fontSize: '0.92rem', color: 'var(--ink-soft)' }}>
                  {status === 'thinking'
                    ? 'Synthesizing symptom patterns and price benchmarks...'
                    : 'Neural engine standing by. Type a description on the left to receive an instant estimate.'}
                </p>
              </div>
            )}

            {status === 'complete' && result && (
              <div className="ai-result-content">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '12px' }}>
                  <span
                    className="ai-diagnosis-pill"
                    style={{
                      marginBottom: 0,
                      background: result.urgency ? `${urgencyColors[result.urgency]}22` : 'var(--green-bg)',
                      color: result.urgency ? urgencyColors[result.urgency] : 'var(--green)',
                      borderColor: result.urgency ? urgencyColors[result.urgency] : 'var(--green)',
                    }}
                  >
                    {result.pill}
                  </span>
                  <span style={{ fontFamily: 'IBM Plex Mono', fontSize: '0.72rem', color: 'var(--ink-soft)' }}>
                    {result.isFallback ? 'Offline Engine' : `AI · ${result.model || 'gpt-6.2-astra'}`}
                  </span>
                </div>

                {result.avgPrice && (
                  <div className="price-out">
                    <small>Estimated Upfront Keemat</small>
                    {result.priceRange || result.avgPrice}
                  </div>
                )}

                <p>{result.description}</p>

                {result.timeEstimate && (
                  <div className="meta-row" style={{ display: 'flex', gap: '16px', marginTop: '18px', fontSize: '0.86rem', color: 'var(--ink-soft)' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={15} style={{ color: 'var(--accent-primary)' }} /> {result.timeEstimate}
                    </span>
                    {result.urgency && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: urgencyColors[result.urgency] }}>
                        <AlertTriangle size={15} /> {result.urgency.charAt(0).toUpperCase() + result.urgency.slice(1)} Priority
                      </span>
                    )}
                  </div>
                )}

                <div className="cta-row" style={{ marginTop: '24px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  {result.status !== 'no_appliance' && (
                    <button
                      type="button"
                      className="btn btn-solid"
                      style={{ padding: '12px 20px', fontSize: '0.92rem' }}
                      onClick={handleBookDiagnosis}
                    >
                      <ShoppingBag size={16} /> Add Fix &amp; Pick Slot
                    </button>
                  )}
                  <a href="#contact" className="btn" style={{ padding: '12px 18px', fontSize: '0.9rem' }}>
                    Request Callback
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
