import { useState } from 'react';
import { SERVICES } from '../data/content';
import { useScrollRevealAll } from '../hooks/useScrollReveal';

export default function Services() {
  const [activeTab, setActiveTab] = useState('all');
  const gridRef = useScrollRevealAll('.scroll-reveal', { threshold: 0.1 });

  const tabs = [
    { id: 'all', label: 'All Services' },
    { id: 'cooling', label: 'AC & Cooling' },
    { id: 'appliances', label: 'Home Appliances' },
    { id: 'electronics', label: 'Electronics' },
  ];

  const filteredServices = SERVICES.filter(
    (s) => activeTab === 'all' || s.category === activeTab
  );

  const handleTilt = (e) => {
    if (window.matchMedia('(hover: none)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    e.currentTarget.style.transform = `perspective(800px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) translateZ(10px)`;
  };

  const handleTiltReset = (e) => {
    e.currentTarget.style.transform = '';
  };

  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-kicker">What we fix</span>
            <h2>Everything that runs your home</h2>
          </div>
          <p>Filter by category or scroll through — every job backed by 6-month warranty and genuine parts guarantee.</p>
        </div>

        <div className="tabs">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              className="tab-btn"
              aria-pressed={activeTab === tab.id}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="service-grid" ref={gridRef}>
          {filteredServices.map((service, index) => {
            const IconComponent = service.icon;
            const delayClass = `delay-${(index % 8) + 1}`;
            return (
              <div
                key={service.id}
                className={`service-card scroll-reveal ${delayClass}`}
                onMouseMove={handleTilt}
                onMouseLeave={handleTiltReset}
              >
                <div className="service-icon">
                  <IconComponent size={24} />
                </div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="service-tag">{service.tag}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
