import { useState, useMemo, useCallback } from 'react';
import { PROMO_CODES, QUICK_CITIES } from '../data/content';
import { checkPincode } from '../engine/diagnosisEngine';
import { BookingContext } from './bookingStore';

export function BookingProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(QUICK_CITIES[0].city);
  const [pincode, setPincode] = useState(QUICK_CITIES[0].pincode);
  const [pincodeInfo, setPincodeInfo] = useState(() => checkPincode(QUICK_CITIES[0].pincode));
  const [promoCode, setPromoCode] = useState('');
  const [promoError, setPromoError] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const addItem = useCallback((service) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === service.id);
      if (existing) {
        return prev.map((item) =>
          item.id === service.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...service, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setPromoCode('');
    setPromoError('');
  }, []);

  const selectCityPreset = useCallback((preset) => {
    setSelectedCity(preset.city);
    setPincode(preset.pincode);
    setPincodeInfo(checkPincode(preset.pincode));
  }, []);

  const verifyPincode = useCallback((rawPin) => {
    const cleaned = String(rawPin || '').replace(/\D/g, '').slice(0, 6);
    setPincode(cleaned);
    const result = checkPincode(cleaned);
    setPincodeInfo(result);
    if (result.serviceable && result.city) {
      setSelectedCity(result.city);
    }
    return result;
  }, []);

  const applyPromo = useCallback((rawCode, currentSubtotal) => {
    const code = String(rawCode || '').trim().toUpperCase();
    if (!code) {
      setPromoCode('');
      setPromoError('');
      return true;
    }
    const promo = PROMO_CODES[code];
    if (!promo) {
      setPromoError('Invalid code. Try WELCOME50 or MISTRI100.');
      return false;
    }
    if (currentSubtotal < promo.minSubtotal) {
      setPromoError(`${code} requires a subtotal of ₹${promo.minSubtotal} or more.`);
      return false;
    }
    setPromoCode(code);
    setPromoError('');
    return true;
  }, []);

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const activePromo = useMemo(() => {
    const promo = PROMO_CODES[promoCode];
    if (!promo || subtotal < promo.minSubtotal) return null;
    return promo;
  }, [promoCode, subtotal]);

  const discount = activePromo ? activePromo.discount : 0;
  const totalPayable = Math.max(0, subtotal - discount);

  const value = {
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
    selectedCategory,
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    selectCityPreset,
    verifyPincode,
    applyPromo,
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}
