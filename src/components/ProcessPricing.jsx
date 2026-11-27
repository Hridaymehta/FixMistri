import { PROCESS_STEPS, PRICING_BOARD } from '../data/content';
import { useScrollReveal, useScrollRevealAll } from '../hooks/useScrollReveal';
import { CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

export function Process() {
  const containerRef = useScrollRevealAll('.process-step');

  return (
    <section id="process" className="scroll-reveal visible">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-kicker">How it works</span>
            <h2>Transparent from start to finish</h2>
          </div>
          <p>Zero surprises. Every doorstep visit follows a verified 4-step protocol with digital job records and upfront approval.</p>
        </div>
        <div className="process-timeline" ref={containerRef}>
          {PROCESS_STEPS.map((step, i) => (
            <div key={step.num} className={`process-step scroll-reveal visible delay-${i + 1}`}>
              <div className="step-number-ring">
                <span className="step-num">{step.num}</span>
              </div>
              {i < PROCESS_STEPS.length - 1 && <div className="step-connector" aria-hidden="true" />}
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pricing() {
  const boardRef = useScrollReveal({ threshold: 0.15 });

  return (
    <section id="pricing" className="scroll-reveal visible">
      <div className="wrap">
        <div className="sec-head" style={{ marginBottom: '32px' }}>
          <div>
            <span className="sec-kicker">Standardized Rates</span>
            <h2>Upfront Pricing Guide</h2>
          </div>
          <p>No arbitrary quotes on arrival. You review and approve the exact repair cost before the mistri turns a single screw.</p>
        </div>

        <div className="board ticket" ref={boardRef}>
          <div className="board-header-row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', flexWrap: 'wrap', gap: '12px' }}>
            <span className="board-title" style={{ margin: 0 }}>VERIFIED RATE CARD — ALL PRICES IN INDIAN RUPEES (₹)</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.82rem', color: 'var(--green)', fontFamily: 'IBM Plex Mono' }}>
              <ShieldCheck size={16} /> 6-Month Service Warranty
            </div>
          </div>

          <div className="pricing-rows">
            {PRICING_BOARD.map((item, idx) => (
              <div key={idx} className="price-row">
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                  <CheckCircle2 size={18} style={{ color: 'var(--accent-primary)', flexShrink: 0, marginTop: '3px' }} />
                  <div>
                    <span className="job">{item.job}</span>
                    <span className="desc">{item.desc}</span>
                  </div>
                </div>
                <span className="amt">{item.amt}</span>
              </div>
            ))}
          </div>

          <div className="board-note" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Sparkles size={16} style={{ color: 'var(--accent-primary)', flexShrink: 0 }} />
            <span>Exact quote varies by make, capacity, and original spare requirement. Visiting charge of ₹99 is waived upon service approval.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
