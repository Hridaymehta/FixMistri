import { useState, useMemo } from 'react';
import {
  Search,
  Star,
  Clock,
  Plus,
  Minus,
  CheckCircle2,
  ChevronRight,
  X,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES, MARKETPLACE_SERVICES } from '../data/content';
import { useBooking } from '../context/bookingStore';
import ServiceDetailModal from './ServiceDetailModal';

export default function Services() {
  const {
    cart,
    addItem,
    updateQty,
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
  } = useBooking();

  const [detailService, setDetailService] = useState(null);
  const [sortBy, setSortBy] = useState('popular');

  const categoryCounts = useMemo(() => {
    const counts = { all: MARKETPLACE_SERVICES.length };
    for (const item of MARKETPLACE_SERVICES) {
      counts[item.categoryId] = (counts[item.categoryId] || 0) + 1;
    }
    return counts;
  }, []);

  const filteredServices = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = MARKETPLACE_SERVICES.filter((item) => {
      const matchesCat =
        selectedCategory === 'all' || item.categoryId === selectedCategory;
      if (!matchesCat) return false;
      if (!query) return true;
      return (
        item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.keywords.some((kw) => kw.includes(query))
      );
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <section id="services">
      <div className="wrap">
        <div className="sec-head">
          <div>
            <span className="sec-kicker">Mistri Rate Card &amp; Menu</span>
            <h2>Select a service, lock a slot</h2>
          </div>
          <p>
            Upfront fixed-rate packages with 180-day spare warranty and zero hidden fees. Add services to your bag or inspect checklists before booking.
          </p>
        </div>

        {/* Search & Sort Toolbar */}
        <div className="catalog-toolbar">
          <div className="catalog-search">
            <Search size={17} className="search-icon" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder='Search "AC foam jet", "RO filter", "fridge", "geyser"...'
              aria-label="Search FixMistri services"
            />
            {searchQuery && (
              <button
                type="button"
                className="clear-search-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="catalog-sort">
            <label htmlFor="catalogSort">Sort:</label>
            <select
              id="catalogSort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="popular">Most Booked</option>
              <option value="rating">Highest Rated</option>
              <option value="price-asc">Price: Low to High</option>
            </select>
          </div>
        </div>

        {/* Category Filter Chips */}
        <div className="tabs catalog-tabs">
          <button
            type="button"
            className="tab-btn"
            aria-pressed={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
          >
            All Services ({categoryCounts.all})
          </button>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                className="tab-btn"
                aria-pressed={selectedCategory === cat.id}
                onClick={() => setSelectedCategory(cat.id)}
              >
                <Icon size={15} />
                <span>{cat.shortTitle}</span>
                <span className="tab-count">{categoryCounts[cat.id] || 0}</span>
              </button>
            );
          })}
        </div>

        {/* Service SKU Grid */}
        {filteredServices.length === 0 ? (
          <div className="catalog-empty">
            <Sparkles size={24} style={{ color: 'var(--accent-primary)' }} />
            <h3>No exact package match</h3>
            <p>
              Describe your issue in the Neural AI Diagnoser below for an instant custom estimate, or reset filters.
            </p>
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
              <button
                type="button"
                className="btn"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                }}
              >
                Reset Filters
              </button>
              <a href="#diagnoser" className="btn btn-solid">
                Try AI Diagnoser →
              </a>
            </div>
          </div>
        ) : (
          <div className="sku-grid">
            {filteredServices.map((service) => {
              const cartItem = cart.find((c) => c.id === service.id);
              const discountPct = service.mrp > service.price
                ? Math.round(((service.mrp - service.price) / service.mrp) * 100)
                : 0;

              return (
                <article key={service.id} className="sku-card">
                  <div className="sku-card-top">
                    <span className="service-badge-pill">{service.badge}</span>
                    <span className="rating-chip">
                      <Star size={13} fill="currentColor" /> {service.rating} ({service.reviews})
                    </span>
                  </div>

                  <h3>{service.title}</h3>
                  <p className="sku-summary">{service.summary}</p>

                  <div className="sku-price-row">
                    <div className="sku-prices">
                      <span className="sku-price">₹{service.price.toLocaleString('en-IN')}</span>
                      {service.mrp > service.price && (
                        <>
                          <span className="sku-mrp">₹{service.mrp.toLocaleString('en-IN')}</span>
                          <span className="sku-off">{discountPct}% off</span>
                        </>
                      )}
                    </div>
                    <span className="sku-duration">
                      <Clock size={13} /> {service.duration}
                    </span>
                  </div>

                  <ul className="sku-highlights">
                    {service.included.slice(0, 2).map((point, idx) => (
                      <li key={idx}>
                        <CheckCircle2 size={14} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="sku-card-actions">
                    <button
                      type="button"
                      className="sku-details-link"
                      onClick={() => setDetailService(service)}
                    >
                      View details <ChevronRight size={15} />
                    </button>

                    {cartItem ? (
                      <div className="qty-stepper">
                        <button
                          type="button"
                          onClick={() => updateQty(service.id, -1)}
                          aria-label={`Remove one ${service.title}`}
                        >
                          <Minus size={14} />
                        </button>
                        <span>{cartItem.qty}</span>
                        <button
                          type="button"
                          onClick={() => updateQty(service.id, 1)}
                          aria-label={`Add one ${service.title}`}
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        className="sku-add-btn"
                        onClick={() => addItem(service)}
                      >
                        <Plus size={15} /> Add
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ServiceDetailModal
        service={detailService}
        onClose={() => setDetailService(null)}
      />
    </section>
  );
}
