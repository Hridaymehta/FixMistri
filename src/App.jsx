import { useState, useEffect, useRef } from 'react';
import '../css/style.css';
import {
  Sun,
  Moon,
  MapPin,
  ShoppingBag,
  Search,
  Star,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  ArrowRight,
  Menu,
  X,
} from 'lucide-react';
import { CATEGORIES, QUICK_CITIES } from './data/content';
import { useCountUp } from './hooks/useScrollReveal';
import { BookingProvider } from './context/BookingContext.jsx';
import { useBooking } from './context/bookingStore';

import Services from './components/Services';
import AIDiagnoser from './components/AIDiagnoser';
import { Process, Pricing } from './components/ProcessPricing';
import MistriTrust from './components/MistriTrust';
import FAQ from './components/FAQ';
import { Contact, Footer } from './components/ContactFooter';
import AIChat from './components/AIChat';
import BookingDrawer from './components/BookingDrawer';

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
      type="button"
      onClick={toggleTheme}
      className="btn header-icon-btn"
      aria-label="Toggle Theme"
    >
      {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
    </button>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [locMenuOpen, setLocMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [pinDraft, setPinDraft] = useState('');
  const locMenuRef = useRef(null);

  const {
    selectedCity,
    pincode,
    pincodeInfo,
    selectCityPreset,
    verifyPincode,
    totalItems,
    setIsDrawerOpen,
  } = useBooking();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!locMenuOpen) return;
    const onDocClick = (e) => {
      if (locMenuRef.current && !locMenuRef.current.contains(e.target)) {
        setLocMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [locMenuOpen]);

  const handlePinSubmit = (e) => {
    e.preventDefault();
    if (pinDraft.length === 6) {
      verifyPincode(pinDraft);
    }
  };

  return (
    <header className={scrolled ? 'header-scrolled' : ''}>
      <div className="wrap nav-row">
        <div className="nav-left-group">
          <a href="#top" className="brand">
            <div className="brand-mark">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
              </svg>
            </div>
            <div className="brand-name">
              FixMistri<span>DOORSTEP REPAIR</span>
            </div>
          </a>

          <div className="location-picker" ref={locMenuRef}>
            <button
              type="button"
              className="location-pill"
              onClick={() => setLocMenuOpen((prev) => !prev)}
              aria-expanded={locMenuOpen}
            >
              <MapPin size={14} style={{ color: 'var(--accent-primary)' }} />
              <span>{selectedCity}</span>
              <small>{pincode || 'Select'}</small>
              <ChevronDown size={14} />
            </button>

            {locMenuOpen && (
              <div className="location-dropdown">
                <div className="location-dropdown-title">Select your city or pincode</div>
                <form className="location-pin-form" onSubmit={handlePinSubmit}>
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    placeholder="Enter 6-digit pincode"
                    value={pinDraft}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setPinDraft(val);
                      if (val.length === 6) verifyPincode(val);
                    }}
                  />
                  <button type="submit">Check</button>
                </form>
                {pincodeInfo && (
                  <p className={`location-pin-msg ${pincodeInfo.serviceable ? 'yes' : 'no'}`}>
                    {pincodeInfo.message}
                  </p>
                )}
                <div className="location-cities-grid">
                  {QUICK_CITIES.map((preset) => (
                    <button
                      key={preset.city}
                      type="button"
                      className={`city-chip ${selectedCity === preset.city ? 'active' : ''}`}
                      onClick={() => {
                        selectCityPreset(preset);
                        setPinDraft(preset.pincode);
                        setLocMenuOpen(false);
                      }}
                    >
                      <span>{preset.city}</span>
                      <small>{preset.eta}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <nav className={`links ${mobileNavOpen ? 'open' : ''}`}>
          <a href="#services" className="nav-link" onClick={() => setMobileNavOpen(false)}>Services</a>
          <a href="#diagnoser" className="nav-link" onClick={() => setMobileNavOpen(false)}>AI Check</a>
          <a href="#trust" className="nav-link" onClick={() => setMobileNavOpen(false)}>Mistris</a>
          <a href="#pricing" className="nav-link" onClick={() => setMobileNavOpen(false)}>Pricing</a>
          <a href="#faq" className="nav-link" onClick={() => setMobileNavOpen(false)}>FAQ</a>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="btn bag-nav-btn"
            onClick={() => setIsDrawerOpen(true)}
            aria-label="Open booking bag"
          >
            <ShoppingBag size={17} />
            <span>Bag</span>
            {totalItems > 0 && <span className="bag-count">{totalItems}</span>}
          </button>
          <ThemeToggle />
          <a href="#services" className="btn btn-solid nav-cta">Book a mistri</a>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setMobileNavOpen((prev) => !prev)}
            aria-label="Toggle navigation"
          >
            {mobileNavOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const {
    selectedCity,
    pincode,
    pincodeInfo,
    verifyPincode,
    setSelectedCategory,
    setSearchQuery,
  } = useBooking();

  const [heroSearch, setHeroSearch] = useState('');
  const [pinInput, setPinInput] = useState(pincode);

  const countHomesRef = useCountUp(48000, 2200);
  const countTimeRef = useCountUp(75, 1800);
  const countWarrantyRef = useCountUp(6, 1500);

  useEffect(() => {
    setPinInput(pincode);
  }, [pincode]);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    setSelectedCategory('all');
    setSearchQuery(heroSearch.trim());
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCategoryTileClick = (catId) => {
    setSearchQuery('');
    setSelectedCategory(catId);
    document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePinCheck = (e) => {
    e.preventDefault();
    if (pinInput.trim().length > 0) {
      verifyPincode(pinInput);
    }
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

      <div className="wrap hero-marketplace-grid" style={{ position: 'relative', zIndex: 1 }}>
        {/* Left Column: Value Prop + Smart Search + Counters */}
        <div className="hero-copy-col">
          <div className="hero-reveal delay-1">
            <span className="job-tag">
              <span className="dot"></span> LIVE IN {selectedCity.toUpperCase()} • 4.89★ VERIFIED MISTRIS
            </span>
          </div>

          <h1 className="hero-reveal delay-2">
            Home services, engineered for speed &amp; upfront rates.
          </h1>

          <p className="hero-sub hero-reveal delay-3" style={{ marginLeft: 0, marginRight: 0, textAlign: 'left' }}>
            Pick a fixed-rate repair package or diagnose symptoms with FixMistri AI. Pay after testing with ₹10,000 service protection and a 180-day warranty.
          </p>

          <form className="hero-search-bar hero-reveal delay-4" onSubmit={handleHeroSearch}>
            <Search size={18} className="hero-search-icon" />
            <input
              type="text"
              value={heroSearch}
              onChange={(e) => setHeroSearch(e.target.value)}
              placeholder='Search "AC foam jet", "RO filter", "fridge"...'
              aria-label="Search doorstep services"
            />
            <button type="submit" className="btn btn-solid">
              Find Service
            </button>
          </form>

          <div className="hero-quick-links hero-reveal delay-5">
            <span>Popular:</span>
            <button type="button" onClick={() => handleCategoryTileClick('ac')}>
              Foam-Jet AC ₹549
            </button>
            <button type="button" onClick={() => handleCategoryTileClick('ro')}>
              RO Service ₹449
            </button>
            <a href="#diagnoser" className="ai-jump-link">
              <Sparkles size={13} /> Ask Neural AI
            </a>
          </div>

          <div className="stat-row hero-reveal delay-6" style={{ justifyContent: 'flex-start', marginTop: '32px' }}>
            <div className="stat">
              <b className="count"><span ref={countHomesRef}>0</span>+</b>
              <span>Homes served</span>
            </div>
            <div className="stat">
              <b className="count"><span ref={countTimeRef}>0</span> min</b>
              <span>Avg arrival</span>
            </div>
            <div className="stat">
              <b className="count"><span ref={countWarrantyRef}>0</span> months</b>
              <span>Parts warranty</span>
            </div>
          </div>
        </div>

        {/* Right Column: Urban-grade Category Quick Picker Card */}
        <div className="hero-picker-card ticket hero-reveal delay-3">
          <div className="picker-card-head">
            <div>
              <span className="sec-kicker" style={{ marginBottom: '4px' }}>Instant Booking Menu</span>
              <h2>What needs fixing today?</h2>
            </div>
            <span className="shield-chip">
              <ShieldCheck size={14} /> ₹10k Shield
            </span>
          </div>

          <div className="picker-tile-grid">
            {CATEGORIES.map((cat) => {
              const Icon = cat.icon;
              return (
                <button
                  key={cat.id}
                  type="button"
                  className="picker-tile"
                  onClick={() => handleCategoryTileClick(cat.id)}
                >
                  <div className="picker-tile-top">
                    <span className="picker-tile-icon">
                      <Icon size={18} />
                    </span>
                    <span className="picker-tile-rating">
                      <Star size={11} fill="currentColor" /> {cat.rating}
                    </span>
                  </div>
                  <strong>{cat.shortTitle}</strong>
                  <small>From ₹{cat.startingPrice}</small>
                </button>
              );
            })}
          </div>

          <form className="pin-check" onSubmit={handlePinCheck} style={{ marginTop: '18px', paddingTop: '16px' }}>
            <label htmlFor="pincode" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MapPin size={14} style={{ color: 'var(--accent-primary)' }} /> Check mistri arrival in your pincode
            </label>
            <div className="pin-row">
              <input
                type="text"
                id="pincode"
                inputMode="numeric"
                maxLength={6}
                placeholder="6-digit pincode"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              />
              <button type="submit">Check</button>
            </div>
            {pincodeInfo && (
              <p className={`pin-result show ${pincodeInfo.serviceable ? 'yes' : 'no'}`}>
                {pincodeInfo.message}
              </p>
            )}
          </form>

          <a href="#diagnoser" className="picker-ai-banner">
            <div>
              <strong>Not sure which service to pick?</strong>
              <span>Describe symptoms in English or Hinglish for an AI estimate</span>
            </div>
            <ArrowRight size={17} />
          </a>
        </div>
      </div>

      <div className="hero-divider" aria-hidden="true" />
    </section>
  );
}

function App() {
  return (
    <BookingProvider>
      <Header />
      <main id="top">
        <Hero />
        <Services />
        <AIDiagnoser />
        <MistriTrust />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <BookingDrawer />
      <AIChat />

      <a
        href="https://wa.me/919812345678"
        target="_blank"
        rel="noopener noreferrer"
        className="wa-float wa-pulse"
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24">
          <path d="M17.5 14.4c-.3-.1-1.7-.8-1.9-.9-.3-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.8-1.4-1.7-1.5-2-.2-.3 0-.5.1-.6l.4-.5c.1-.1.2-.3.2-.4.1-.1 0-.3 0-.4-.1-.1-.6-1.4-.8-2-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 1.9s.8 2.2.9 2.4c.1.2 1.6 2.5 3.9 3.5.5.2 1 .4 1.3.5.5.2 1 .1 1.4.1.4-.1 1.2-.5 1.4-1 .2-.5.2-.9.1-1z" />
          <path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.9 14a8.2 8.2 0 0 1-11.7 1l-.3-.2-3.1.8.8-3-.2-.3A8.2 8.2 0 1 1 20.2 12a8.1 8.1 0 0 1-2.3 4z" />
        </svg>
      </a>
    </BookingProvider>
  );
}

export default App;
