import { useState, useRef } from 'react';
import { FAQS } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { HelpCircle } from 'lucide-react';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null);
  const sectionRef = useScrollReveal({ threshold: 0.1 });
  const answerRefs = useRef([]);

  const toggle = (idx) => {
    setOpenIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" ref={sectionRef} className="scroll-reveal visible">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-kicker" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <HelpCircle size={15} /> Got questions?
            </span>
            <h2>Frequently Asked Questions</h2>
          </div>
          <p>Everything you need to know about doorstep warranties, emergency bookings, technicians, and invoicing.</p>
        </div>
        <div className="faq-list">
          {FAQS.map((faq, idx) => {
            const isOpen = openIdx === idx;
            const currentEl = answerRefs.current[idx];
            const contentHeight = isOpen && currentEl ? `${currentEl.scrollHeight}px` : '0px';

            return (
              <div key={idx} className={`faq-item ${isOpen ? 'open' : ''}`} data-open={isOpen}>
                <button
                  type="button"
                  className="faq-q"
                  onClick={() => toggle(idx)}
                  aria-expanded={isOpen}
                >
                  <span>{faq.q}</span>
                  <span className="plus" aria-hidden="true">+</span>
                </button>
                <div
                  ref={(el) => (answerRefs.current[idx] = el)}
                  className={`faq-a ${isOpen ? 'open' : ''}`}
                  style={{
                    maxHeight: contentHeight,
                    opacity: isOpen ? 1 : 0,
                    transition: 'max-height 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
                  }}
                >
                  <div className="faq-a-inner">
                    {faq.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
