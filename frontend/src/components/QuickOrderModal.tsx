import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  X,
  CheckCircle2,
  ShieldCheck,
  Sparkles,
  AlertCircle,
  FileText,
  User,
  Phone,
  Mail,
  MapPin,
  Gift,
  Loader2,
} from 'lucide-react';
import { Product, OrderRequest, CartItem } from '../types';
import { formatCurrency, generateOrderNumber } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useStoreData } from '../context/StoreDataContext';

interface QuickOrderModalProps {
  orderData?: {
    product: Product;
    quantity: number;
    selectedVariants: { [key: string]: string };
  } | null;
  isCartCheckout?: boolean;
  onClose: () => void;
}

export const QuickOrderModal: React.FC<QuickOrderModalProps> = ({
  orderData,
  isCartCheckout,
  onClose,
}) => {
  const { addOrder } = useStoreData();
  const {
    items: cartItems,
    clearCart,
    discount,
    subtotal: cartSubtotal,
    deliveryFee: cartDeliveryFee,
    total: cartTotal,
  } = useCart();

  if (!orderData && !isCartCheckout) return null;
  if (isCartCheckout && cartItems.length === 0) return null;

  // Determine items to order
  const checkoutItems: CartItem[] = orderData
    ? [
        {
          product: orderData.product,
          quantity: orderData.quantity,
          selectedVariants: orderData.selectedVariants,
        },
      ]
    : cartItems;

  const subtotal = orderData ? orderData.product.price * orderData.quantity : cartSubtotal;
  const deliveryFee = orderData ? (subtotal > 15000 ? 0 : 500) : cartDeliveryFee;
  const activeDiscount = orderData ? 0 : discount;
  const total = orderData ? subtotal + deliveryFee : cartTotal;

  // Form State
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Colombo');
  const [notes, setNotes] = useState('');
  const [giftWrap, setGiftWrap] = useState(true);
  const [giftMessage, setGiftMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [completedOrder, setCompletedOrder] = useState<OrderRequest | null>(null);

  const validateStep2 = () => {
    const err: { [key: string]: string } = {};
    if (!fullName.trim()) err.fullName = 'Please enter your full name';
    if (!phone.trim()) {
      err.phone = 'Phone number is required for delivery concierge';
    } else if (phone.trim().length < 8) {
      err.phone = 'Please enter a valid phone number (min 8 digits)';
    }
    if (!email.trim()) {
      err.email = 'Email is required for your order request copy';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      err.email = 'Please enter a valid email address';
    }
    if (!address.trim()) err.address = 'Delivery address is required';

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleProceedToSummary = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep2()) {
      setStep(3);
    }
  };

  const handleSubmitOrder = () => {
    setIsSubmitting(true);

    const orderNumber = generateOrderNumber();
    const newOrder: OrderRequest = {
      id: Math.random().toString(36).substring(2, 9),
      orderNumber,
      items: checkoutItems,
      customer: {
        fullName,
        phone,
        email,
        address,
        city,
        notes,
        giftWrap,
        giftMessage,
      },
      subtotal,
      deliveryFee,
      discount: activeDiscount,
      total,
      createdAt: new Date().toISOString(),
      status: 'pending_confirmation',
    };

    // Save to local storage and StoreDataContext for admin fulfillment
    try {
      addOrder(newOrder);
      const existing = JSON.parse(localStorage.getItem('rj_order_requests') || '[]');
      existing.unshift(newOrder);
      localStorage.setItem('rj_order_requests', JSON.stringify(existing));
    } catch {
      // ignore
    }

    if (isCartCheckout) {
      clearCart();
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setCompletedOrder(newOrder);
      setStep(4);

      // Trigger celebratory romantic confetti
      try {
        confetti({
          particleCount: 95,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#FF1493', '#FF4FA3', '#FFFFFF', '#FF85C0'],
        });
      } catch {
        // ignore
      }
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 md:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 bg-black/85 backdrop-blur-md"
        onClick={step === 4 ? onClose : undefined}
      />

      {/* Modal Dialog: Slide-up on mobile, centered spring scale on desktop */}
      <motion.div
        initial={{ y: '100%', opacity: 0.8 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 28, stiffness: 300 }}
        className="relative w-full max-w-2xl bg-white dark:bg-[#121216] rounded-t-3xl sm:rounded-3xl border-t sm:border border-[#D9D9D9] dark:border-[#FF1493]/35 shadow-2xl overflow-hidden z-10 max-h-[92vh] sm:max-h-[90vh] flex flex-col text-[#222222] dark:text-white"
      >
        {/* Header */}
        <div className="px-6 py-4 bg-[#FAFAFC] dark:bg-zinc-950/80 border-b border-[#D9D9D9] dark:border-zinc-800 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#FF1493] animate-pulse" />
            <h3 className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#222222] dark:text-white font-sans">
              {step === 4 ? 'Order Request Registered' : 'Quick Order Request (No Payment Required)'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white p-1 rounded-lg transition-colors active:scale-90"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Progress Tracker */}
        {step < 4 && (
          <div className="px-6 py-3 bg-[#F5F5F7] dark:bg-[#0d0d10] border-b border-[#D9D9D9] dark:border-zinc-800/60 flex items-center justify-between text-xs font-medium text-[#666666] dark:text-zinc-400 shrink-0">
            <span className={step >= 1 ? 'text-[#FF1493] font-semibold flex items-center gap-1' : ''}>
              <span>1. Items Review</span>
            </span>
            <span>→</span>
            <span className={step >= 2 ? 'text-[#FF1493] font-semibold flex items-center gap-1' : ''}>
              <span>2. Delivery Info</span>
            </span>
            <span>→</span>
            <span className={step >= 3 ? 'text-[#FF1493] font-semibold flex items-center gap-1' : ''}>
              <span>3. Review & Request</span>
            </span>
          </div>
        )}

        {/* Body Content with Step Transitions */}
        <div className="p-6 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {/* STEP 1: Product Confirmation */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {checkoutItems.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex gap-4 p-3.5 rounded-2xl bg-[#FAFAFC] dark:bg-zinc-900/60 border border-[#D9D9D9] dark:border-zinc-800"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-[#FF1493]">
                          {item.product.collection === 'romeo' ? 'For Romeo' : 'For Juliet'} • {item.product.category}
                        </span>
                        <h4 className="text-sm font-semibold text-[#222222] dark:text-white truncate">
                          {item.product.name}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-[#666666] dark:text-zinc-400 mt-1">
                          <span>Qty: <strong className="text-[#222222] dark:text-white">{item.quantity}</strong></span>
                          <span>Price: <strong className="text-[#222222] dark:text-white">{formatCurrency(item.product.price)}</strong></span>
                        </div>
                        {Object.keys(item.selectedVariants).length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-1.5">
                            {Object.entries(item.selectedVariants).map(([k, v]) => (
                              <span key={k} className="text-[10px] px-1.5 py-0.5 rounded bg-[#F5F5F7] dark:bg-zinc-800 text-[#222222] dark:text-zinc-300 border border-[#D9D9D9] dark:border-transparent">
                                {k}: {v}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 rounded-xl bg-[#FF1493]/10 border border-[#FF1493]/30 flex items-start gap-3 text-xs text-[#222222] dark:text-zinc-300">
                  <ShieldCheck className="w-5 h-5 text-[#FF1493] shrink-0 mt-0.5" />
                  <div>
                    <strong className="text-[#222222] dark:text-white">Direct Concierge Order Flow:</strong>
                    <p className="mt-0.5 text-[#666666] dark:text-zinc-400">
                      No online card processing or instant billing. Once you submit this order request, our Romeo & Juliet team contacts you via WhatsApp or phone to confirm delivery time and dispatch details.
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#D9D9D9] dark:border-zinc-800">
                  <div>
                    <span className="text-xs text-[#666666] dark:text-zinc-400">Total payable on confirmation:</span>
                    <p className="text-xl font-bold text-[#222222] dark:text-white">
                      {formatCurrency(total)}
                    </p>
                  </div>
                  <button
                    onClick={() => setStep(2)}
                    className="py-3 px-6 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white shadow-neon-pink-sm transition-all active:scale-95"
                  >
                    Continue to Delivery Details →
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Customer Delivery Information Form */}
            {step === 2 && (
              <motion.form
                key="step2"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.2 }}
                onSubmit={handleProceedToSummary}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                      Your Full Name *
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] dark:text-zinc-500" />
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Kasun Perera"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-800 focus:border-[#FF1493] focus:outline-none text-sm placeholder-[#666666] dark:placeholder-zinc-500"
                      />
                    </div>
                    {errors.fullName && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-rose-500 mt-1"
                      >
                        {errors.fullName}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                      Phone / WhatsApp Number *
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] dark:text-zinc-500" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="e.g. 077 123 4567"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-800 focus:border-[#FF1493] focus:outline-none text-sm placeholder-[#666666] dark:placeholder-zinc-500"
                      />
                    </div>
                    {errors.phone && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-rose-500 mt-1"
                      >
                        {errors.phone}
                      </motion.p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                      Email Address *
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] dark:text-zinc-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. kasun@example.com"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-800 focus:border-[#FF1493] focus:outline-none text-sm placeholder-[#666666] dark:placeholder-zinc-500"
                      />
                    </div>
                    {errors.email && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xs text-rose-500 mt-1"
                      >
                        {errors.email}
                      </motion.p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                      City / District *
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Colombo, Kandy, Galle..."
                      className="w-full px-3 py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-800 focus:border-[#FF1493] focus:outline-none text-sm placeholder-[#666666] dark:placeholder-zinc-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                    Delivery Address *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 w-4 h-4 text-[#666666] dark:text-zinc-500" />
                    <textarea
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Apartment/House number, Street name, Area"
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-800 focus:border-[#FF1493] focus:outline-none text-sm resize-none placeholder-[#666666] dark:placeholder-zinc-500"
                    />
                  </div>
                  {errors.address && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-rose-500 mt-1"
                    >
                      {errors.address}
                    </motion.p>
                  )}
                </div>

                {/* Gift Options */}
                <div className="p-3.5 rounded-xl bg-[#FAFAFC] dark:bg-zinc-900/60 border border-[#D9D9D9] dark:border-zinc-800 space-y-3">
                  <label className="flex items-center space-x-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={giftWrap}
                      onChange={(e) => setGiftWrap(e.target.checked)}
                      className="w-4 h-4 rounded text-[#FF1493] focus:ring-[#FF1493] bg-[#F5F5F7] dark:bg-zinc-800 border-[#D9D9D9] dark:border-zinc-700"
                    />
                    <span className="text-xs text-[#222222] dark:text-zinc-300 flex items-center gap-1.5">
                      <Gift className="w-3.5 h-3.5 text-[#FF1493]" />
                      <span>Complimentary signature Romeo & Juliet luxury gift packaging & pink ribbon</span>
                    </span>
                  </label>

                  {giftWrap && (
                    <div>
                      <label className="block text-[11px] font-medium text-[#666666] dark:text-zinc-400 mb-1">
                        Personalized romantic message (handwritten card):
                      </label>
                      <input
                        type="text"
                        value={giftMessage}
                        onChange={(e) => setGiftMessage(e.target.value)}
                        placeholder="e.g. Happy Anniversary, my forever love! — Kasun"
                        className="w-full px-3 py-2 rounded-lg bg-[#F5F5F7] dark:bg-zinc-950 text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-800 text-xs focus:border-[#FF1493] focus:outline-none placeholder-[#666666] dark:placeholder-zinc-500"
                      />
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#D9D9D9] dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white active:scale-95 transition-transform"
                  >
                    ← Back to Items
                  </button>
                  <button
                    type="submit"
                    className="py-3 px-6 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white shadow-neon-pink-sm transition-all active:scale-95"
                  >
                    Review Order Summary →
                  </button>
                </div>
              </motion.form>
            )}

            {/* STEP 3: Order Summary & Request Submission */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: -15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 15 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                <div className="p-4 rounded-2xl bg-[#FAFAFC] dark:bg-zinc-900/60 border border-[#D9D9D9] dark:border-zinc-800 space-y-3">
                  <h4 className="text-xs uppercase tracking-wider font-semibold text-[#666666] dark:text-zinc-400 flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#FF1493]" />
                    <span>Order Summary</span>
                  </h4>

                  <div className="space-y-1 divide-y divide-[#D9D9D9] dark:divide-zinc-800/60">
                    {checkoutItems.map((it, idx) => (
                      <div key={idx} className="flex justify-between items-center text-xs py-1.5">
                        <span className="text-[#222222] dark:text-zinc-300">
                          {it.product.name} ({it.quantity}x)
                        </span>
                        <span className="font-semibold text-[#222222] dark:text-white">
                          {formatCurrency(it.product.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-between items-center text-xs py-1 text-[#666666] dark:text-zinc-400 pt-2 border-t border-[#D9D9D9] dark:border-zinc-800">
                    <span>Standard Romantic Express Delivery:</span>
                    <span>{deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}</span>
                  </div>

                  {activeDiscount > 0 && (
                    <div className="flex justify-between items-center text-xs py-1 text-emerald-600 dark:text-emerald-400">
                      <span>Voucher Discount:</span>
                      <span>-{formatCurrency(activeDiscount)}</span>
                    </div>
                  )}

                  {giftWrap && (
                    <div className="flex justify-between items-center text-xs py-1 text-[#FF1493]">
                      <span>Signature Luxury Gift Wrapping:</span>
                      <span>Complimentary (FREE)</span>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-base pt-2 border-t border-[#D9D9D9] dark:border-zinc-800 font-bold text-[#222222] dark:text-white">
                    <span>Total Amount Due on Confirmation:</span>
                    <span className="text-lg text-[#FF1493]">{formatCurrency(total)}</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFAFC] dark:bg-zinc-900/60 border border-[#D9D9D9] dark:border-zinc-800 space-y-2 text-xs">
                  <h4 className="font-semibold text-[#222222] dark:text-zinc-300">Deliver To:</h4>
                  <p className="text-[#666666] dark:text-zinc-400">
                    <strong className="text-[#222222] dark:text-white">{fullName}</strong> • {phone} • {email}
                  </p>
                  <p className="text-[#666666] dark:text-zinc-400">{address}, {city}</p>
                  {giftMessage && (
                    <p className="text-[#222222] dark:text-zinc-300 italic pt-1 border-t border-[#D9D9D9] dark:border-zinc-800/60">
                      Card message: "{giftMessage}"
                    </p>
                  )}
                </div>

                <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Please note: This is an <strong>order request</strong>. No charge has been made. A member of our concierge team will reach out directly to confirm stock and delivery timings.
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#D9D9D9] dark:border-zinc-800">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="text-xs text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white active:scale-95 transition-transform"
                  >
                    ← Edit Details
                  </button>
                  <button
                    onClick={handleSubmitOrder}
                    disabled={isSubmitting}
                    className="py-3 px-8 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white shadow-neon-pink-sm transition-all flex items-center gap-2 disabled:opacity-50 active:scale-95"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Registering Order Request...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>Place Order Request</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 4: Order Confirmation Feedback */}
            {step === 4 && completedOrder && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="text-center py-6 space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#FF1493]/20 border border-[#FF1493] flex items-center justify-center text-[#FF1493] mx-auto shadow-neon-pink-sm animate-badge-pop">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#FF1493]">
                    Order Request Received
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#222222] dark:text-white mt-1">
                    Thank You, {completedOrder.customer.fullName}!
                  </h3>
                  <p className="text-sm text-[#666666] dark:text-zinc-400 mt-2 max-w-md mx-auto">
                    Your romantic gift order request has been logged under reference number:
                  </p>
                  <div className="inline-block px-4 py-2 mt-3 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 border border-[#FF1493]/40 text-[#FF1493] font-mono font-bold tracking-widest text-lg shadow-inner">
                    {completedOrder.orderNumber}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAFAFC] dark:bg-zinc-900/60 border border-[#D9D9D9] dark:border-zinc-800 text-left text-xs space-y-2 max-w-md mx-auto text-[#222222] dark:text-zinc-300">
                  <div className="flex justify-between border-b border-[#D9D9D9] dark:border-zinc-800 pb-2">
                    <span>Items Count:</span>
                    <span className="font-semibold text-[#222222] dark:text-white">{completedOrder.items.length} item(s)</span>
                  </div>
                  <div className="flex justify-between border-b border-[#D9D9D9] dark:border-zinc-800 pb-2">
                    <span>Estimated Total:</span>
                    <span className="font-bold text-[#FF1493]">{formatCurrency(completedOrder.total)}</span>
                  </div>
                  <div className="flex justify-between border-b border-[#D9D9D9] dark:border-zinc-800 pb-2">
                    <span>Status:</span>
                    <span className="text-amber-600 dark:text-amber-400 font-semibold">Awaiting Manual Confirmation</span>
                  </div>
                  <p className="text-[11px] text-[#666666] dark:text-zinc-400 pt-1">
                    We will contact your phone (<strong>{completedOrder.customer.phone}</strong>) or WhatsApp to confirm your preferred delivery schedule before dispatching. No online payment was processed.
                  </p>
                </div>

                <div className="pt-4 flex justify-center gap-3">
                  <button
                    onClick={onClose}
                    className="py-3 px-8 rounded-xl text-sm font-semibold bg-[#FF1493] hover:bg-[#FF2A9D] text-white shadow-neon-pink-sm transition-all active:scale-95"
                  >
                    Done & Continue Shopping
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};
