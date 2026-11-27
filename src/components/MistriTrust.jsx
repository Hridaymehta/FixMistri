import { Star, BadgeCheck, MapPin } from 'lucide-react';
import { CUSTOMER_REVIEWS, SPECIALISTS, TRUST_PILLARS } from '../data/content';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function MistriTrust() {
  const sectionRef = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="trust" ref={sectionRef} className="scroll-reveal visible">
      <div className="wrap">
        {/* FixMistri Shield Pillars */}
        <div className="trust-pillars-grid">
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="trust-pillar-card">
                <div className="trust-pillar-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Verified Specialists */}
        <div className="sec-head" style={{ marginTop: '64px', marginBottom: '32px' }}>
          <div>
            <span className="sec-kicker">Verified Technicians</span>
            <h2>Meet our certified mistris</h2>
          </div>
          <p>
            Every technician passes background screening, tool audits, and OEM inverter &amp; PCB assessments before their first doorstep job.
          </p>
        </div>

        <div className="specialists-grid">
          {SPECIALISTS.map((spec, idx) => (
            <div key={idx} className="specialist-card">
              <div className="specialist-top">
                <div className="specialist-avatar" aria-hidden="true">
                  {spec.name
                    .split(' ')
                    .map((p) => p[0])
                    .join('')}
                </div>
                <div style={{ flex: 1 }}>
                  <div className="specialist-name-row">
                    <h3>{spec.name}</h3>
                    <span className="rating-chip">
                      <Star size={12} fill="currentColor" /> {spec.rating}
                    </span>
                  </div>
                  <p className="specialist-role">{spec.role}</p>
                </div>
              </div>

              <div className="specialist-stats">
                <span>{spec.experience} exp</span>
                <span>•</span>
                <span>{spec.jobsDone} fixes</span>
                <span>•</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                  <MapPin size={12} /> {spec.city}
                </span>
              </div>

              <div className="specialist-cert">
                <BadgeCheck size={14} /> {spec.cert}
              </div>
            </div>
          ))}
        </div>

        {/* Recent Homeowner Reviews */}
        <div className="reviews-strip">
          {CUSTOMER_REVIEWS.map((rev, idx) => (
            <blockquote key={idx} className="review-card">
              <div className="review-head">
                <span className="rating-chip">
                  <Star size={12} fill="currentColor" /> {rev.rating}.0
                </span>
                <span className="review-service">{rev.service}</span>
              </div>
              <p>&ldquo;{rev.quote}&rdquo;</p>
              <footer>
                <strong>{rev.name}</strong>
                <span>{rev.city}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
