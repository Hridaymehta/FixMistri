import { useState, useEffect, useMemo } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MapPin,
  Calendar,
  Clock,
  Tag,
  ShieldCheck,
  CheckCircle,
  ArrowRight,
  Star,
} from 'lucide-react';
import { useBooking } from '../context/bookingStore';
import { PROMO_CODES, QUICK_CITIES, SPECIALISTS, TIME_SLOTS } from '../data/content';

function getUpcomingDays() {
  const formatter = new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  });
  return [0, 1, 2].map((offset) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    const label = offset === 0 ? 'Today' : offset === 1 ? 'Tomorrow' : formatter.format(date);
    return {
      id: `day-${offset}`,
      label,
      sub: formatter.format(date),
    };
  });
}

export default function BookingDrawer() {
  const {
    cart,
    totalItems,
    subtotal,
    discount,
    totalPayable,
    promoCode,
    activePromo,
    promoError,
    isDrawerOpen,
    setIsDrawerOpen,
    selectedCity,
    pincode,
    pincodeInfo,
    verifyPincode,
    selectCityPreset,
    updateQty,
    removeItem,
    clearCart,
    applyPromo,
  } = useBooking();

  const days = useMemo(() => getUpcomingDays(), []);
  const [selectedDay, setSelectedDay] = useState(days[0].id);
  const [selectedSlot, setSelectedSlot] = useState(TIME_SLOTS[0]);
  const [promoInput, setPromoInput] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [pinDraft, setPinDraft] = useState(pincode);
  const [confirmedTicket, setConfirmedTicket] = useState(null);

  useEffect(() => {
    setPinDraft(pincode);
  }, [pincode]);

  useEffect(() => {
    if (!isDrawerOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setIsDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, setIsDrawerOpen]);

  const assignedSpecialist = useMemo(() => {
    const firstCat = cart[0]?.categoryId || '';
    if (firstCat === 'ac') return SPECIALISTS[0];
    if (firstCat === 'ro' || firstCat === 'geyser') return SPECIALISTS[2];
    return SPECIALISTS[1];
  }, [cart]);

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    applyPromo(promoInput, subtotal);
  };

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const ticketCode = `FM-${Math.floor(1000 + Math.random() * 9000)}`;
    const otp = String(Math.floor(1000 + Math.random() * 9000));
    const dayObj = days.find((d) => d.id === selectedDay) || days[0];

    setConfirmedTicket({
      ticketCode,
      otp,
      dayLabel: `${dayObj.label} (${dayObj.sub})`,
      slot: selectedSlot,
      city: selectedCity,
      pincode,
      totalPayable,
      customerName: customerName.trim(),
      phone: phone.trim(),
      address: address.trim(),
      specialist: assignedSpecialist,
      items: cart.map((item) => ({ title: item.title, qty: item.qty, price: item.price })),
    });
    clearCart();
  };

  const handleResetAndClose = () => {
    setConfirmedTicket(null);
    setIsDrawerOpen(false);
  };

  const whatsappText = confirmedTicket
    ? encodeURIComponent(
        `Hi FixMistri, my booking #${confirmedTicket.ticketCode} is placed for ${confirmedTicket.dayLabel}, ${confirmedTicket.slot} at ${confirmedTicket.address}, ${confirmedTicket.city} (${confirmedTicket.pincode}). Services: ${confirmedTicket.items.map((i) => `${i.title} x${i.qty}`).join(', ')}. Total: ₹${confirmedTicket.totalPayable}.`
      )
    : '';

  return (
    <>
      {/* Sticky Cart Bar when bag has items */}
      {totalItems > 0 && !isDrawerOpen && (
        <div className="sticky-bag-bar">
          <div className="sticky-bag-info">
            <strong>
              {totalItems} {totalItems === 1 ? 'service' : 'services'} in bag
            </strong>
            <span>₹{totalPayable.toLocaleString('en-IN')} • Pay after service</span>
          </div>
          <button
            type="button"
            className="btn btn-solid"
            onClick={() => {
              setConfirmedTicket(null);
              setIsDrawerOpen(true);
            }}
          >
            Select Slot &amp; Book <ArrowRight size={16} />
          </button>
        </div>
      )}

      {/* Slide-over Checkout Drawer */}
      <div
        className={`drawer-backdrop ${isDrawerOpen ? 'open' : ''}`}
        onClick={() => setIsDrawerOpen(false)}
        aria-hidden={!isDrawerOpen}
      />
      <aside
        className={`booking-drawer ${isDrawerOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="FixMistri Booking Bag & Slot Checkout"
      >
        <div className="drawer-head">
          <div>
            <span className="sec-kicker" style={{ marginBottom: '2px' }}>
              Doorstep Checkout
            </span>
            <h3>
              {confirmedTicket
                ? 'Dispatch Confirmed'
                : `Your Service Bag (${totalItems})`}
            </h3>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={() => setIsDrawerOpen(false)}
            aria-label="Close booking drawer"
          >
            <X size={20} />
          </button>
        </div>

        <div className="drawer-body">
          {confirmedTicket ? (
            <div className="dispatch-ticket">
              <div className="dispatch-check">
                <CheckCircle size={34} />
              </div>
              <span className="sec-kicker" style={{ color: 'var(--green)' }}>
                Verified Mistri Assigned
              </span>
              <h4>Ticket #{confirmedTicket.ticketCode}</h4>
              <p className="dispatch-sub">
                Share start OTP <strong className="otp-pill">{confirmedTicket.otp}</strong> only when your technician arrives.
              </p>

              <div className="specialist-mini-card">
                <div>
                  <strong>{confirmedTicket.specialist.name}</strong>
                  <span>{confirmedTicket.specialist.role}</span>
                  <small>{confirmedTicket.specialist.cert}</small>
                </div>
                <span className="rating-chip">
                  <Star size={12} fill="currentColor" /> {confirmedTicket.specialist.rating}
                </span>
              </div>

              <div className="dispatch-meta">
                <div>
                  <span>Arrival Window</span>
                  <strong>{confirmedTicket.dayLabel} • {confirmedTicket.slot}</strong>
                </div>
                <div>
                  <span>Service Address</span>
                  <strong>
                    {confirmedTicket.address}, {confirmedTicket.city} ({confirmedTicket.pincode})
                  </strong>
                </div>
                <div>
                  <span>Payable After Testing</span>
                  <strong>₹{confirmedTicket.totalPayable.toLocaleString('en-IN')}</strong>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '18px' }}>
                <a
                  href={`https://wa.me/919812345678?text=${whatsappText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-wa"
                >
                  Send Booking Copy on WhatsApp
                </a>
                <button type="button" className="btn" onClick={handleResetAndClose}>
                  Done
                </button>
              </div>
            </div>
          ) : cart.length === 0 ? (
            <div className="drawer-empty">
              <p>Your booking bag is empty.</p>
              <a
                href="#services"
                className="btn btn-solid"
                onClick={() => setIsDrawerOpen(false)}
              >
                Browse Fixed-Rate Services
              </a>
            </div>
          ) : (
            <form id="drawerCheckoutForm" onSubmit={handleConfirmBooking}>
              {/* 1. Cart Items */}
              <div className="drawer-section">
                <div className="drawer-section-title">Selected Services</div>
                <div className="drawer-items">
                  {cart.map((item) => (
                    <div key={item.id} className="drawer-item">
                      <div className="drawer-item-info">
                        <strong>{item.title}</strong>
                        <span>
                          ₹{item.price.toLocaleString('en-IN')} • {item.duration}
                        </span>
                      </div>
                      <div className="drawer-item-controls">
                        <div className="qty-stepper sm">
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>
                          <span>{item.qty}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(item.id, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                        <button
                          type="button"
                          className="remove-item-btn"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.title}`}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 2. Promo Codes */}
              <div className="drawer-section">
                <div className="drawer-section-title">
                  <Tag size={14} /> Offers &amp; Promo
                </div>
                <div className="promo-pills">
                  {Object.values(PROMO_CODES).map((promo) => (
                    <button
                      key={promo.code}
                      type="button"
                      className={`promo-chip ${promoCode === promo.code ? 'active' : ''}`}
                      onClick={() => {
                        setPromoInput(promo.code);
                        applyPromo(promo.code, subtotal);
                      }}
                    >
                      <span>{promo.code}</span>
                      <small>{promo.label}</small>
                    </button>
                  ))}
                </div>
                <div className="promo-input-row">
                  <input
                    type="text"
                    placeholder="Enter promo code"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value.toUpperCase())}
                  />
                  <button
                    type="button"
                    className="btn"
                    onClick={handlePromoSubmit}
                  >
                    Apply
                  </button>
                </div>
                {promoError && <p className="drawer-error">{promoError}</p>}
                {activePromo && (
                  <p className="drawer-success">
                    Applied {activePromo.code}: -₹{activePromo.discount} saved!
                  </p>
                )}
              </div>

              {/* 3. Pincode & City */}
              <div className="drawer-section">
                <div className="drawer-section-title">
                  <MapPin size={14} /> Service Area ({selectedCity})
                </div>
                <div className="drawer-pin-row">
                  <input
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={pinDraft}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '').slice(0, 6);
                      setPinDraft(val);
                      if (val.length === 6) verifyPincode(val);
                    }}
                    placeholder="6-digit pincode"
                    required
                  />
                  <select
                    value={selectedCity}
                    onChange={(e) => {
                      const preset = QUICK_CITIES.find((c) => c.city === e.target.value);
                      if (preset) selectCityPreset(preset);
                    }}
                    aria-label="Select city"
                  >
                    {QUICK_CITIES.map((c) => (
                      <option key={c.city} value={c.city}>
                        {c.city}
                      </option>
                    ))}
                  </select>
                </div>
                {pincodeInfo && (
                  <p className={pincodeInfo.serviceable ? 'drawer-success' : 'drawer-error'}>
                    {pincodeInfo.message}
                  </p>
                )}
              </div>

              {/* 4. Day & Time Slot */}
              <div className="drawer-section">
                <div className="drawer-section-title">
                  <Calendar size={14} /> Choose Arrival Slot
                </div>
                <div className="day-grid">
                  {days.map((day) => (
                    <button
                      key={day.id}
                      type="button"
                      className={`slot-pill ${selectedDay === day.id ? 'active' : ''}`}
                      onClick={() => setSelectedDay(day.id)}
                    >
                      <strong>{day.label}</strong>
                      <small>{day.sub}</small>
                    </button>
                  ))}
                </div>
                <div className="slot-grid">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      className={`slot-pill ${selectedSlot === slot ? 'active' : ''}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      <Clock size={12} /> {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* 5. Contact & Address */}
              <div className="drawer-section">
                <div className="drawer-section-title">Visit Details</div>
                <div className="drawer-fields">
                  <input
                    type="text"
                    placeholder="Full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    required
                  />
                  <input
                    type="tel"
                    placeholder="10-digit mobile number"
                    pattern="[0-9]{10}"
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    required
                  />
                  <textarea
                    rows={2}
                    placeholder="House / Flat No., Building, Landmark"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    required
                  />
                </div>
              </div>

              {/* 6. Bill Breakdown */}
              <div className="drawer-bill">
                <div className="bill-row">
                  <span>Service Subtotal</span>
                  <span>₹{subtotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="bill-row">
                  <span>FixMistri ₹10k Damage Shield</span>
                  <span style={{ color: 'var(--green)' }}>FREE</span>
                </div>
                {discount > 0 && (
                  <div className="bill-row" style={{ color: 'var(--green)' }}>
                    <span>Promo ({activePromo?.code})</span>
                    <span>-₹{discount}</span>
                  </div>
                )}
                <div className="bill-total">
                  <span>Payable After Testing</span>
                  <span>₹{totalPayable.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </form>
          )}
        </div>

        {!confirmedTicket && cart.length > 0 && (
          <div className="drawer-foot">
            <div className="drawer-shield-note">
              <ShieldCheck size={14} /> Zero advance payment • Free reschedule up to 2h prior
            </div>
            <button
              type="submit"
              form="drawerCheckoutForm"
              className="btn btn-solid"
              style={{ width: '100%' }}
            >
              Confirm Mistri Dispatch — ₹{totalPayable.toLocaleString('en-IN')}
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
