import { useEffect } from 'react';
import { X, Star, Clock, CheckCircle2, Info, ShieldCheck, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useBooking } from '../context/bookingStore';

export default function ServiceDetailModal({ service, onClose }) {
  const { cart, addItem, updateQty, setIsDrawerOpen } = useBooking();

  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [service, onClose]);

  if (!service) return null;

  const cartItem = cart.find((item) => item.id === service.id);
  const discountPct = service.mrp > service.price
    ? Math.round(((service.mrp - service.price) / service.mrp) * 100)
    : 0;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label={service.title}>
      <div className="service-modal" onClick={(e) => e.stopPropagation()}>
        <div className="service-modal-head">
          <div>
            <span className="service-badge-pill">{service.badge}</span>
            <h3>{service.title}</h3>
            <div className="service-meta-line">
              <span className="rating-chip">
                <Star size={13} fill="currentColor" /> {service.rating} ({service.reviews})
              </span>
              <span>
                <Clock size={13} /> {service.duration}
              </span>
            </div>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close service details">
            <X size={20} />
          </button>
        </div>

        <div className="service-modal-body">
          <div className="modal-price-banner">
            <div>
              <span className="modal-price-now">₹{service.price.toLocaleString('en-IN')}</span>
              {service.mrp > service.price && (
                <>
                  <span className="modal-price-mrp">₹{service.mrp.toLocaleString('en-IN')}</span>
                  <span className="modal-price-off">{discountPct}% OFF</span>
                </>
              )}
            </div>
            <span className="shield-inline">
              <ShieldCheck size={15} /> ₹10k FixMistri Shield
            </span>
          </div>

          <p className="modal-summary">{service.summary}</p>

          <div className="modal-lists">
            <div className="modal-list-box">
              <h4>What is included</h4>
              <ul>
                {service.included.map((point, idx) => (
                  <li key={idx}>
                    <CheckCircle2 size={15} className="inc-icon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {service.excluded?.length > 0 && (
              <div className="modal-list-box muted">
                <h4>Please note (transparent extras)</h4>
                <ul>
                  {service.excluded.map((point, idx) => (
                    <li key={idx}>
                      <Info size={15} className="exc-icon" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        <div className="service-modal-foot">
          {cartItem ? (
            <div className="modal-action-row">
              <div className="qty-stepper lg">
                <button type="button" onClick={() => updateQty(service.id, -1)} aria-label="Decrease quantity">
                  <Minus size={16} />
                </button>
                <span>{cartItem.qty}</span>
                <button type="button" onClick={() => updateQty(service.id, 1)} aria-label="Increase quantity">
                  <Plus size={16} />
                </button>
              </div>
              <button
                type="button"
                className="btn btn-solid"
                onClick={() => {
                  onClose();
                  setIsDrawerOpen(true);
                }}
              >
                <ShoppingBag size={17} /> Proceed to Slot &amp; Book
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn btn-solid"
              style={{ width: '100%' }}
              onClick={() => addItem(service)}
            >
              <Plus size={17} /> Add to Booking Bag — ₹{service.price.toLocaleString('en-IN')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
