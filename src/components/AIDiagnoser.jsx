import { useState } from 'react';
import { Bot, Clock, AlertTriangle, Sparkles } from 'lucide-react';
import { diagnose } from '../engine/diagnosisEngine';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function AIDiagnoser() {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState('idle'); // idle, thinking, complete
  const [result, setResult] = useState(null);
  const sectionRef = useScrollReveal();

  const analyze = () => {
    if (input.trim().length < 3) return;
    setStatus('thinking');
    setResult(null);

    // Brief processing delay for fluid AI feel
    setTimeout(() => {
      const diagResult = diagnose(input);
      setResult(diagResult);
      setStatus('complete');
    }, 750);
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
            <h2>Instant AI Symptom Check & Estimate</h2>
          </div>
          <p>
            Describe your appliance issue in plain Hindi, Hinglish, or English. Our diagnosis engine calculates probable causes, upfront costs, and technician arrival times.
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
                "AC not cooling"
              </button>
              {', '}
              <button
                type="button"
                onClick={() => setInput('Refrigerator freezer freezing but lower fridge warm')}
                style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', textDecoration: 'underline', padding: 0, font: 'inherit', cursor: 'pointer' }}
              >
                "Fridge warm"
              </button>
              {', '}
              <button
                type="button"
                onClick={() => setInput('RO water purifier slow flow and beep alarm')}
                style={{ background: 'none', border: 'none', color: 'var(--accent-primary)', textDecoration: 'underline', padding: 0, font: 'inherit', cursor: 'pointer' }}
              >
                "RO slow flow"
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
                <span
                  className="ai-diagnosis-pill"
                  style={{
                    background: result.urgency ? `${urgencyColors[result.urgency]}22` : 'var(--green-bg)',
                    color: result.urgency ? urgencyColors[result.urgency] : 'var(--green)',
                    borderColor: result.urgency ? urgencyColors[result.urgency] : 'var(--green)',
                  }}
                >
                  {result.pill}
                </span>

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

                <div className="cta-row" style={{ marginTop: '24px' }}>
                  <a href="#contact" className="btn btn-solid" style={{ padding: '12px 24px', fontSize: '0.92rem' }}>
                    Book technician for this fix →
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
