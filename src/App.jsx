import { useState, useEffect } from 'react';
import '../css/style.css';
import { Sun, Moon, MapPin } from 'lucide-react';
import { checkPincode } from './engine/diagnosisEngine';
import { useCountUp } from './hooks/useScrollReveal';

import Services from './components/Services';
import AIDiagnoser from './components/AIDiagnoser';
import { Process, Pricing } from './components/ProcessPricing';
import FAQ from './components/FAQ';
import { Contact, Footer } from './components/ContactFooter';
import AIChat from './components/AIChat';

function ThemeToggle() {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <button 
      onClick={toggleTheme} 
      className="btn" 
      style={{ padding: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--surface)', borderColor: 'var(--border)' }}
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
    </button>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={scrolled ? 'header-scrolled' : ''}>
      <div className="wrap nav-row">
        <a href="#" className="brand">
          <div className="brand-mark">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
          </div>
          <div className="brand-name">
            FixMistri<span>DOORSTEP REPAIR</span>
          </div>
        </a>
        <nav className="links">
          <a href="#services" className="nav-link">Services</a>
          <a href="#process" className="nav-link">How it Works</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <ThemeToggle />
          <a href="#contact" className="btn btn-solid nav-cta">Book a repair</a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [pincode, setPincode] = useState('');
  const [pinResult, setPinResult] = useState(null);

  const countHomesRef = useCountUp(48000, 2200);
  const countTimeRef = useCountUp(75, 1800);
  const countWarrantyRef = useCountUp(6, 1500);

  const handlePinCheck = () => {
    if (pincode.trim().length === 0) return;
    const result = checkPincode(pincode);
    setPinResult(result);
  };

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-gradient" />
        <div className="hero-grid-pattern" />
        <div className="hero-shapes">
          <div className="floating-shape shape-1" />
          <div className="floating-shape shape-2" />
          <div className="floating-shape shape-3" />
          <div className="floating-shape shape-4" />
          <div className="floating-shape shape-5" />
        </div>
      </div>

      <div className="wrap hero-grid" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ textAlign: 'center' }}>
          <div className="hero-reveal delay-1">
            <span className="job-tag">
              <span className="dot"></span> TECHNICIANS AVAILABLE TODAY
            </span>
          </div>
          <h1 className="hero-reveal delay-2">
            Something broken at home?<br />We'll fix it at your door.
          </h1>
          <p className="hero-sub hero-reveal delay-3">
            AC, fridge, washing machine, RO, geyser, mobile, laptop, furniture — one call books a verified technician. Upfront pricing, 6-month warranty.
          </p>
          <div className="hero-cta hero-reveal delay-4">
            <a href="#contact" className="btn btn-solid">Book a repair</a>
          </div>

          {/* Pincode Checker */}
          <div className="pin-check hero-reveal delay-5" style={{ marginTop: '36px', maxWidth: '440px', marginLeft: 'auto', marginRight: 'auto' }}>
            <label htmlFor="pincode" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
              <MapPin size={15} style={{ color: 'var(--accent-primary)' }} /> Check service availability in your area
            </label>
            <div className="pin-row">
              <input
                type="text"
                id="pincode"
                inputMode="numeric"
                maxLength={6}
                placeholder="Enter 6-digit pincode"
                value={pincode}
                onChange={(e) => { setPincode(e.target.value.replace(/\D/g, '')); setPinResult(null); }}
                onKeyDown={(e) => e.key === 'Enter' && handlePinCheck()}
              />
              <button type="button" onClick={handlePinCheck}>Check</button>
            </div>
            {pinResult && (
              <p className={`pin-result show ${pinResult.serviceable ? 'yes' : 'no'}`}>
                {pinResult.message}
              </p>
            )}
          </div>

          <div className="stat-row hero-reveal delay-6">
            <div className="stat">
              <b className="count"><span ref={countHomesRef}>0</span>+</b>
              <span>Homes served across India</span>
            </div>
            <div className="stat">
              <b className="count"><span ref={countTimeRef}>0</span> min</b>
              <span>Average arrival time</span>
            </div>
            <div className="stat">
              <b className="count"><span ref={countWarrantyRef}>0</span> months</b>
              <span>Service warranty</span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-divider" aria-hidden="true" />
    </section>
  );
}

function App() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <AIDiagnoser />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <AIChat />
      
      <a href="https://wa.me/919812345678" target="_blank" rel="noopener noreferrer" className="wa-float wa-pulse" aria-label="WhatsApp">
        <svg viewBox="0 0 24 24"><path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.8-1.4-1.7-1.5-2-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.6-1.4-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1z"/><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.9 14a8.2 8.2 0 0 1-11.7 1l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 20.2 12a8.1 8.1 0 0 1-2.3 4z"/></svg>
      </a>
    </>
  );
}

export default App;
