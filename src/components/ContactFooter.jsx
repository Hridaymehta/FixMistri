import { useState } from 'react';
import { Phone, MessageCircle, Clock, Shield, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Contact() {
  const [status, setStatus] = useState('idle');
  const [ticketNum, setTicketNum] = useState('');
  const sectionRef = useScrollReveal({ threshold: 0.1 });

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setTicketNum(`FM-${Math.floor(Math.random() * 9000 + 1000)}`);
      setStatus('success');
    }, 850);
  };

  return (
    <section id="contact" ref={sectionRef} className="scroll-reveal visible">
      <div className="wrap contact-grid">
        <div>
          <span className="sec-kicker">Doorstep Dispatch</span>
          <h2 style={{ marginBottom: '24px' }}>Let&apos;s get it fixed today</h2>
          <p style={{ color: 'var(--ink-soft)', marginBottom: '32px', lineHeight: 1.6 }}>
            Book in 30 seconds. A verified mistri in your neighbourhood will be assigned with all standard diagnostic equipment.
          </p>

          <div className="info-block glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div className="info-icon"><Phone size={18} /></div>
              <h3>Call Support</h3>
            </div>
            <p className="mono">+91 98123 45678</p>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Toll-free across Delhi-NCR, Mumbai, Bangalore</span>
          </div>

          <div className="info-block glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div className="info-icon" style={{ background: 'var(--wa)' }}><MessageCircle size={18} /></div>
              <h3>Instant WhatsApp Help</h3>
            </div>
            <p className="mono">+91 98123 45678</p>
            <span style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>Share video or audio of appliance noise for rapid triage</span>
          </div>

          <div className="info-block glass-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <div className="info-icon"><Clock size={18} /></div>
              <h3>Operating Hours</h3>
            </div>
            <p>8:00 AM – 9:00 PM, All 7 Days</p>
            <span style={{ fontSize: '0.8rem', color: 'var(--green)', display: 'inline-flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
              <span className="dot" style={{ width: '8px', height: '8px', background: 'var(--green)', borderRadius: '50%', display: 'inline-block' }}></span>
              Technicians on duty right now
            </span>
          </div>
        </div>

        <div className="form-ticket ticket">
          {status === 'success' ? (
            <div className="confirm show" style={{ textAlign: 'center', padding: '40px 24px' }}>
              <div style={{ width: '64px', height: '64px', margin: '0 auto 20px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--green)' }}>
                <CheckCircle size={36} />
              </div>
              <span className="sec-kicker" style={{ color: 'var(--green)' }}>Booking Confirmed</span>
              <h3 style={{ fontSize: '1.7rem', marginTop: '8px', textTransform: 'none' }}>Technician Assigned</h3>
              <p style={{ marginTop: '8px', color: 'var(--ink-soft)' }}>Your priority service ticket ID is:</p>
              <div className="num" style={{ fontSize: '2rem', letterSpacing: '0.05em', color: 'var(--accent-primary)', fontWeight: 800, margin: '14px 0' }}>
                #{ticketNum}
              </div>
              <p style={{ fontSize: '0.94rem', color: 'var(--ink-soft)', maxWidth: '36ch', margin: '0 auto 24px', lineHeight: 1.5 }}>
                Our technician will call your mobile within 30 minutes to confirm arrival time and carry genuine spare parts.
              </p>
              <button
                type="button"
                className="btn btn-solid"
                onClick={() => setStatus('idle')}
                style={{ width: '100%' }}
              >
                Book another service
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <span className="sec-kicker" style={{ margin: 0 }}>Direct Doorstep Request</span>
                <span style={{ fontSize: '0.78rem', color: 'var(--ink-soft)', fontFamily: 'IBM Plex Mono' }}>₹99 Diagnostic Fee</span>
              </div>

              <div className="field">
                <label htmlFor="appliance">What appliance requires attention?</label>
                <select id="appliance" required defaultValue="">
                  <option value="" disabled>Select an appliance...</option>
                  <option value="ac">Air Conditioner (Split / Window / Inverter)</option>
                  <option value="fridge">Refrigerator (Single / Double Door / Side-by-Side)</option>
                  <option value="washing_machine">Washing Machine (Front / Top Load / Semi)</option>
                  <option value="ro">Water Purifier / RO / UV</option>
                  <option value="geyser">Geyser / Water Heater</option>
                  <option value="electronics">Laptop / TV / Audio / Microwave</option>
                  <option value="other">Other Household Device</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="issue">Describe the fault symptoms</label>
                <textarea
                  id="issue"
                  placeholder="e.g. Water is leaking from the bottom corner during rinse; error code E2 on digital display"
                  required
                  rows={3}
                ></textarea>
              </div>

              <div className="field-row">
                <div className="field">
                  <label htmlFor="phone">10-Digit Mobile</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="98765 43210"
                    required
                    pattern="[0-9]{10}"
                    maxLength={10}
                  />
                </div>
                <div className="field">
                  <label htmlFor="pincodeForm">Service Pincode</label>
                  <input
                    type="text"
                    id="pincodeForm"
                    placeholder="6-digit PIN"
                    required
                    pattern="[0-9]{6}"
                    maxLength={6}
                  />
                </div>
              </div>

              <div className="form-foot" style={{ marginTop: '16px' }}>
                <button
                  type="submit"
                  className="btn btn-solid"
                  disabled={status === 'submitting'}
                  style={{ width: '100%', padding: '14px 24px', fontSize: '1rem' }}
                >
                  {status === 'submitting' ? (
                    'Dispatching Technician...'
                  ) : (
                    <>
                      Confirm Doorstep Booking <ArrowRight size={18} />
                    </>
                  )}
                </button>
                <div className="form-note" style={{ display: 'flex', alignItems: 'center', gap: '8px', justifyContent: 'center', marginTop: '12px' }}>
                  <Shield size={14} style={{ color: 'var(--green)' }} />
                  <span>No payment required now. Pay securely after service completion and testing.</span>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="brand" style={{ marginBottom: '16px' }}>
              <div className="brand-mark" style={{ width: '36px', height: '36px' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '20px', height: '20px' }}>
                  <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                </svg>
              </div>
              <div className="brand-name" style={{ fontSize: '1.25rem' }}>
                FixMistri
              </div>
            </div>
            <p style={{ maxWidth: '32ch', fontSize: '0.92rem', lineHeight: 1.6 }}>
              India&apos;s premier doorstep appliance and home electronics repair network. Certified technicians, transparent pricing, 6-month warranty on original spares.
            </p>
          </div>
          <div>
            <h4>CORE SERVICES</h4>
            <ul>
              <li><a href="#services">AC Repair &amp; Jet Servicing</a></li>
              <li><a href="#services">Refrigerator Gas &amp; Compressor</a></li>
              <li><a href="#services">Washing Machine PCB &amp; Motor</a></li>
              <li><a href="#services">RO Filter Membrane Replacement</a></li>
              <li><a href="#services">Geyser Heating Coil &amp; Thermostat</a></li>
            </ul>
          </div>
          <div>
            <h4>COMPANY</h4>
            <ul>
              <li><a href="#process">How It Works</a></li>
              <li><a href="#pricing">Transparent Pricing</a></li>
              <li><a href="#faq">Warranty Terms</a></li>
              <li><a href="#contact">Contact Support</a></li>
              <li><a href="#contact">Technician Onboarding</a></li>
            </ul>
          </div>
          <div>
            <h4>TRUST &amp; SAFETY</h4>
            <ul>
              <li><a href="#faq">100% Background-Checked Staff</a></li>
              <li><a href="#faq">Original OEM Spares Guarantee</a></li>
              <li><a href="#faq">GST Invoices on Demand</a></li>
              <li><a href="#faq">Digital Job Card Tracking</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} FixMistri Technologies Pvt. Ltd. All rights reserved.</span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Sparkles size={14} style={{ color: 'var(--accent-primary)' }} /> Engineered for precision, speed &amp; reliability.
          </span>
        </div>
      </div>
    </footer>
  );
}
