import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import {
  X,
  ShoppingBag,
  Trash2,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Heart,
  Truck,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatCurrency } from '../utils/format';

interface MiniCartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export const MiniCartDrawer: React.FC<MiniCartDrawerProps> = ({
  isOpen,
  onClose,
  onCheckout,
}) => {
  const navigate = useNavigate();
  const {
    items,
    removeFromCart,
    updateQuantity,
    totalItems,
    subtotal,
    deliveryFee,
    total,
  } = useCart();

  const freeDeliveryThreshold = 15000;
  const progressPercent = Math.min(100, Math.round((subtotal / freeDeliveryThreshold) * 100));

  const handleGoToCart = () => {
    onClose();
    navigate('/cart');
  };

  const handleCheckoutNow = () => {
    onClose();
    onCheckout();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative w-full max-w-md h-full bg-white dark:bg-[#0d0d11] text-[#222222] dark:text-white shadow-2xl flex flex-col justify-between border-l border-[#D9D9D9] dark:border-[#FF1493]/25 z-10 overflow-hidden"
          >
            {/* Top Bar */}
            <div className="p-5 border-b border-[#D9D9D9] dark:border-zinc-800/80 bg-[#FAFAFC] dark:bg-zinc-950/70 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="w-8 h-8 rounded-full bg-[#FF1493]/15 border border-[#FF1493]/35 flex items-center justify-center text-[#FF1493]">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-serif font-bold text-[#222222] dark:text-white">Your Shopping Bag</h3>
                  <span className="text-xs text-[#666666] dark:text-zinc-400">
                    {totalItems} {totalItems === 1 ? 'item' : 'items'} selected
                  </span>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                aria-label="Close cart drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Bar */}
            <div className="px-5 py-3 bg-[#F5F5F7] dark:bg-[#13131a] border-b border-[#D9D9D9] dark:border-zinc-800/60 text-xs text-[#222222] dark:text-zinc-300">
              <div className="flex items-center justify-between mb-1.5">
                <span className="flex items-center gap-1.5 text-[#222222] dark:text-zinc-300 font-medium">
                  <Truck className="w-3.5 h-3.5 text-[#FF1493]" />
                  {subtotal >= freeDeliveryThreshold ? (
                    <strong className="text-emerald-600 dark:text-emerald-400">Unlocked FREE Express Delivery!</strong>
                  ) : (
                    <span>
                      Add <strong>{formatCurrency(freeDeliveryThreshold - subtotal)}</strong> for Free Delivery
                    </span>
                  )}
                </span>
                <span className="text-[#666666] dark:text-zinc-400 text-[11px]">{progressPercent}%</span>
              </div>
              <div className="w-full h-1.5 bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.5, ease: 'easeOut' }}
                  className="h-full bg-gradient-to-r from-[#FF1493] to-[#FF4FA3]"
                />
              </div>
            </div>

            {/* Items List Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-[#D9D9D9] dark:border-zinc-800 flex items-center justify-center text-[#666666] dark:text-zinc-500 mb-4 shadow-inner">
                    <ShoppingBag className="w-8 h-8 stroke-1" />
                  </div>
                  <h4 className="text-lg font-serif font-bold text-[#222222] dark:text-white mb-1">
                    Your bag is empty
                  </h4>
                  <p className="text-xs text-[#666666] dark:text-zinc-400 max-w-xs mb-6">
                    Surprise your lover with watches, silk gowns, jewelry, and bespoke keepsakes.
                  </p>
                  <div className="flex flex-col gap-2.5 w-full max-w-xs">
                    <button
                      onClick={() => {
                        onClose();
                        navigate('/for-your-romeo');
                      }}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-white dark:bg-[#1a1a24] text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-[#FF1493]/40 hover:border-[#FF1493] transition-all cursor-pointer"
                    >
                      Shop For Romeo
                    </button>
                    <button
                      onClick={() => {
                        onClose();
                        navigate('/for-your-juliet');
                      }}
                      className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] text-white shadow-neon-pink-sm cursor-pointer"
                    >
                      Shop For Juliet
                    </button>
                  </div>
                </div>
              ) : (
                items.map((item, idx) => (
                  <motion.div
                    key={`${item.product.id}-${idx}`}
                    layout
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.2 }}
                    className="p-3.5 rounded-2xl bg-white dark:bg-zinc-900/80 border border-[#D9D9D9] dark:border-zinc-800 flex gap-3.5 items-center relative group shadow-sm"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 rounded-xl object-cover shrink-0 bg-[#FAFAFC] dark:bg-black border border-[#D9D9D9] dark:border-transparent"
                    />

                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#FF1493]">
                        {item.product.collection === 'romeo' ? 'For Romeo' : 'For Juliet'}
                      </span>
                      <h4 className="text-xs font-semibold text-[#222222] dark:text-white truncate">
                        {item.product.name}
                      </h4>

                      {Object.keys(item.selectedVariants).length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                          {Object.entries(item.selectedVariants).map(([k, v]) => (
                            <span
                              key={k}
                              className="text-[10px] px-1.5 py-0.2 rounded bg-[#F5F5F7] dark:bg-zinc-800 text-[#222222] dark:text-zinc-300 border border-[#D9D9D9] dark:border-transparent"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs font-bold text-[#222222] dark:text-white">
                          {formatCurrency(item.product.price * item.quantity)}
                        </span>

                        {/* Quantity Counter */}
                        <div className="flex items-center rounded-lg border border-[#D9D9D9] dark:border-zinc-700 bg-[#F5F5F7] dark:bg-zinc-950 overflow-hidden text-xs">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                Math.max(1, item.quantity - 1),
                                item.selectedVariants
                              )
                            }
                            className="px-2 py-0.5 text-[#222222] dark:text-zinc-400 hover:text-[#FF1493] dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800"
                          >
                            -
                          </button>
                          <span className="px-2 font-semibold text-[#222222] dark:text-white">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.quantity + 1,
                                item.selectedVariants
                              )
                            }
                            className="px-2 py-0.5 text-[#222222] dark:text-zinc-400 hover:text-[#FF1493] dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-800"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Delete action */}
                    <button
                      onClick={() => removeFromCart(item.product.id, item.selectedVariants)}
                      className="text-[#666666] dark:text-zinc-500 hover:text-rose-500 p-1 self-start transition-colors cursor-pointer"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary & Order Trigger */}
            {items.length > 0 && (
              <div className="p-5 border-t border-[#D9D9D9] dark:border-zinc-800/90 bg-[#FAFAFC] dark:bg-zinc-950/80 space-y-4">
                <div className="space-y-1.5 text-xs text-[#666666] dark:text-zinc-300">
                  <div className="flex justify-between">
                    <span>Subtotal:</span>
                    <span className="font-semibold text-[#222222] dark:text-white">{formatCurrency(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Delivery:</span>
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {deliveryFee === 0 ? 'FREE' : formatCurrency(deliveryFee)}
                    </span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#222222] dark:text-white pt-2 border-t border-[#D9D9D9] dark:border-zinc-800">
                    <span>Total Amount:</span>
                    <span className="text-[#FF1493]">{formatCurrency(total)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    onClick={handleGoToCart}
                    className="py-3 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-zinc-900 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-[#222222] dark:text-zinc-200 border border-[#D9D9D9] dark:border-zinc-700 transition-all text-center cursor-pointer"
                  >
                    View Bag
                  </button>

                  <button
                    onClick={handleCheckoutNow}
                    className="py-3 px-3 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white shadow-neon-pink-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>Quick Order</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <p className="text-[10px] text-[#666666] dark:text-zinc-400 text-center flex items-center justify-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-[#FF1493]" />
                  <span>Direct concierge request — no online payment charged</span>
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
