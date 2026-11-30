import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Tag,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/format';

interface CartPageProps {
  onProceedToCheckout: () => void;
}

export const CartPage: React.FC<CartPageProps> = ({ onProceedToCheckout }) => {
  const navigate = useNavigate();
  const {
    items,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    subtotal,
    deliveryFee,
    discount,
    total,
    promoCode,
    applyPromoCode,
  } = useCart();

  const [inputCode, setInputCode] = useState('');
  const [promoMessage, setPromoMessage] = useState<{ success: boolean; message: string } | null>(null);

  const handleApplyCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCode.trim()) return;
    const res = applyPromoCode(inputCode);
    setPromoMessage(res);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center pt-24 pb-20 px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35 }}
          className="text-center max-w-md mx-auto p-8 rounded-3xl bg-white dark:bg-[#0f0f14] border border-[#D9D9D9] dark:border-zinc-800 shadow-sm dark:shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-[#FF1493]/15 border border-[#FF1493]/30 flex items-center justify-center text-[#FF1493] mx-auto mb-6 shadow-neon-pink-sm animate-float">
            <ShoppingBag className="w-8 h-8" />
          </div>

          <h2 className="text-2xl font-serif font-bold text-[#222222] dark:text-white mb-2">
            Your Shopping Bag is Empty
          </h2>
          <p className="text-xs text-[#666666] dark:text-zinc-400 mb-8 leading-relaxed">
            Discover thoughtfully curated gifts, jewelry, watches, and romantic surprises crafted for your partner.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/for-your-romeo"
              className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-white dark:bg-[#1a1a24] text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-[#FF1493]/40 hover:border-[#FF1493] transition-all active:scale-95 text-center"
            >
              Shop For Romeo
            </Link>
            <Link
              to="/for-your-juliet"
              className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] text-white shadow-neon-pink-sm hover:from-[#FF2A9D] hover:to-[#FF69B4] transition-all active:scale-95 text-center"
            >
              Shop For Juliet
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-[#222222] dark:text-white">
      {/* Title */}
      <div className="flex items-center justify-between pb-6 mb-8 border-b border-[#D9D9D9] dark:border-zinc-800">
        <div>
          <h1 className="text-3xl font-serif font-bold text-[#222222] dark:text-white">Your Shopping Bag</h1>
          <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">
            {totalItems} romantic {totalItems === 1 ? 'item' : 'items'} selected for your love
          </p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-[#666666] dark:text-zinc-400 hover:text-rose-500 flex items-center gap-1 transition-colors active:scale-95 cursor-pointer"
        >
          <Trash2 className="w-4 h-4" />
          <span>Clear All</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left: Items List with AnimatePresence */}
        <div className="lg:col-span-8 space-y-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => {
              const lineTotal = item.product.price * item.quantity;
              return (
                <motion.div
                  key={`${item.product.id}-${index}`}
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -30, height: 0, marginBottom: 0 }}
                  transition={{ duration: 0.28 }}
                  className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-zinc-800/80 hover:border-[#FF1493]/30 transition-all flex flex-col sm:flex-row items-center gap-4 sm:gap-6 shadow-sm dark:shadow-md"
                >
                  {/* Image */}
                  <Link
                    to={`/product/${item.product.slug}`}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-[#FAFAFC] dark:bg-black shrink-0 border border-[#D9D9D9] dark:border-transparent"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-full h-full object-cover hover:scale-105 transition-transform"
                    />
                  </Link>

                  {/* Details */}
                  <div className="flex-1 min-w-0 text-center sm:text-left">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF1493]">
                      {item.product.collection === 'romeo' ? 'For Romeo' : 'For Juliet'} • {item.product.category}
                    </span>
                    <Link
                      to={`/product/${item.product.slug}`}
                      className="block text-base font-semibold text-[#222222] dark:text-white hover:text-[#FF1493] transition-colors truncate"
                    >
                      {item.product.name}
                    </Link>

                    {/* Selected Variants */}
                    {Object.keys(item.selectedVariants).length > 0 && (
                      <div className="flex flex-wrap justify-center sm:justify-start gap-1.5 mt-1.5">
                        {Object.entries(item.selectedVariants).map(([k, v]) => (
                          <span
                            key={k}
                            className="text-[11px] px-2 py-0.5 rounded bg-[#F5F5F7] dark:bg-zinc-800 text-[#222222] dark:text-zinc-300 border border-[#D9D9D9] dark:border-transparent"
                          >
                            {k}: {v}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="text-sm font-semibold text-[#666666] dark:text-zinc-300 mt-2">
                      {formatCurrency(item.product.price)} each
                    </div>
                  </div>

                  {/* Quantity Controls & Line Total */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-3">
                    <div className="flex items-center rounded-xl border border-[#D9D9D9] dark:border-zinc-700 bg-[#F5F5F7] dark:bg-zinc-900 overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.product.id,
                            Math.max(1, item.quantity - 1),
                            item.selectedVariants
                          )
                        }
                        className="px-3 py-1 text-[#222222] dark:text-zinc-300 hover:text-[#FF1493] active:scale-90 transition-transform"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-xs font-semibold text-[#222222] dark:text-white">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1, item.selectedVariants)
                        }
                        className="px-3 py-1 text-[#222222] dark:text-zinc-300 hover:text-[#FF1493] active:scale-90 transition-transform"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-bold text-[#222222] dark:text-white block">
                        {formatCurrency(lineTotal)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id, item.selectedVariants)}
                        className="text-xs text-[#666666] dark:text-zinc-500 hover:text-rose-500 mt-1 inline-block transition-colors active:scale-95 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          <div className="pt-4 flex justify-between items-center">
            <Link
              to="/"
              className="text-xs text-[#666666] dark:text-zinc-400 hover:text-[#FF1493] flex items-center gap-1.5 transition-colors active:scale-95"
            >
              ← Continue Browsing Collections
            </Link>
          </div>
        </div>

        {/* Right: Order Summary Card */}
        <div className="lg:col-span-4">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-zinc-800/90 shadow-lg dark:shadow-2xl space-y-6 sticky top-28">
            <h3 className="text-lg font-serif font-bold text-[#222222] dark:text-white border-b border-[#D9D9D9] dark:border-zinc-800 pb-3">
              Order Summary
            </h3>

            {/* Voucher input */}
            <form onSubmit={handleApplyCode} className="space-y-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                Couples Promo Code
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={inputCode}
                  onChange={(e) => setInputCode(e.target.value)}
                  placeholder="e.g. LOVE10 or FOREVER20"
                  className="flex-1 px-3 py-2 rounded-xl bg-[#F5F5F7] dark:bg-zinc-900 text-[#222222] dark:text-white placeholder-[#666666] dark:placeholder-zinc-500 border border-[#D9D9D9] dark:border-zinc-800 text-xs focus:border-[#FF1493] focus:outline-none uppercase"
                />
                <button
                  type="submit"
                  className="py-2 px-4 rounded-xl text-xs font-semibold bg-[#FAFAFC] dark:bg-zinc-800 hover:bg-[#FF1493] text-[#222222] dark:text-white hover:text-white border border-[#D9D9D9] dark:border-transparent transition-all active:scale-95 cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoMessage && (
                <motion.p
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-xs mt-1 ${
                    promoMessage.success ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {promoMessage.message}
                </motion.p>
              )}
            </form>

            {/* Calculation rows */}
            <div className="space-y-3 text-xs text-[#666666] dark:text-zinc-300 pt-2 border-t border-[#D9D9D9] dark:border-zinc-800">
              <div className="flex justify-between">
                <span>Subtotal ({totalItems} items):</span>
                <span className="font-semibold text-[#222222] dark:text-white">{formatCurrency(subtotal)}</span>
              </div>

              {discount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                  <span>Romantic Discount ({promoCode}):</span>
                  <span>-{formatCurrency(discount)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Express Romantic Delivery:</span>
                <span className="font-semibold text-[#222222] dark:text-white">
                  {deliveryFee === 0 ? 'FREE (Orders over 15K)' : formatCurrency(deliveryFee)}
                </span>
              </div>

              <div className="flex justify-between text-[#FF1493]">
                <span>Signature Gift Box Packaging:</span>
                <span>Complimentary</span>
              </div>

              <div className="flex justify-between items-baseline pt-4 border-t border-[#D9D9D9] dark:border-zinc-800 text-base font-bold text-[#222222] dark:text-white">
                <span>Estimated Total:</span>
                <span className="text-xl text-[#FF1493]">{formatCurrency(total)}</span>
              </div>
            </div>

            {/* Checkout / Order Request Button */}
            <button
              onClick={onProceedToCheckout}
              className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white font-semibold text-sm tracking-wider uppercase shadow-neon-pink-sm transition-all flex items-center justify-center gap-2 active:scale-95 btn-shimmer"
            >
              <span>Proceed to Quick Order</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="p-3.5 rounded-xl bg-[#FAFAFC] dark:bg-zinc-900/60 border border-[#D9D9D9] dark:border-zinc-800/60 text-[11px] text-[#666666] dark:text-zinc-400 flex items-start gap-2">
              <ShieldCheck className="w-4 h-4 text-[#FF1493] shrink-0 mt-0.5" />
              <span>
                No online credit card entry required. Submitting starts an order request that our concierge team confirms with you directly.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
