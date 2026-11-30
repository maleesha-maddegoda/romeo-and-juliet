import React from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { useToast } from '../components/Toast';
import { formatCurrency } from '../utils/format';
import { Product } from '../types';

interface WishlistPageProps {
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const WishlistPage: React.FC<WishlistPageProps> = ({ onQuickView, onBuyNow }) => {
  const { items, removeFromWishlist } = useWishlist();
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const handleMoveToCart = (product: Product) => {
    addToCart(product, 1, {});
    removeFromWishlist(product.id);
    showToast({
      type: 'cart',
      title: 'Moved to Bag',
      message: `${product.name} moved from wishlist into your bag.`,
    });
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
            <Heart className="w-8 h-8 fill-[#FF1493]" />
          </div>

          <h2 className="text-2xl font-serif font-bold text-[#222222] dark:text-white mb-2">
            Your Wishlist is Waiting
          </h2>
          <p className="text-xs text-[#666666] dark:text-zinc-400 mb-8 leading-relaxed">
            Save watches, fine jewelry, fragrance elixirs, and bespoke couple gifts you love. They will be waiting for you right here.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/for-your-romeo"
              className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-white dark:bg-[#1a1a24] text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-[#FF1493]/40 hover:border-[#FF1493] transition-all active:scale-95 text-center"
            >
              Browse Romeo
            </Link>
            <Link
              to="/for-your-juliet"
              className="flex-1 py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] text-white shadow-neon-pink-sm hover:from-[#FF2A9D] hover:to-[#FF69B4] transition-all active:scale-95 text-center"
            >
              Browse Juliet
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-[#222222] dark:text-white">
      {/* Title Header */}
      <div className="pb-6 mb-8 border-b border-[#D9D9D9] dark:border-zinc-800">
        <h1 className="text-3xl font-serif font-bold text-[#222222] dark:text-white">Couples Wishlist</h1>
        <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">
          {items.length} romantic {items.length === 1 ? 'gift idea' : 'gift ideas'} saved for your partner
        </p>
      </div>

      {/* Grid of Wishlist Items with Animated Exits */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {items.map(({ product }) => (
            <motion.div
              key={product.id}
              layout
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
              className="group rounded-2xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-zinc-800 hover:border-[#FF1493]/50 transition-all overflow-hidden flex flex-col justify-between shadow-sm dark:shadow-md"
            >
              <div className="relative aspect-square w-full bg-[#FAFAFC] dark:bg-black overflow-hidden border-b border-[#D9D9D9] dark:border-transparent">
                <Link to={`/product/${product.slug}`} className="block w-full h-full">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </Link>

                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 hover:bg-rose-900/80 text-white flex items-center justify-center transition-colors active:scale-90"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-black/70 text-[#222222] dark:text-zinc-300 backdrop-blur-sm border border-[#D9D9D9] dark:border-transparent">
                  {product.collection === 'romeo' ? 'For Romeo' : 'For Juliet'}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] uppercase font-semibold text-[#FF1493]">
                    {product.category}
                  </span>
                  <Link
                    to={`/product/${product.slug}`}
                    className="block text-sm font-semibold text-[#222222] dark:text-white group-hover:text-[#FF1493] transition-colors truncate mt-0.5"
                  >
                    {product.name}
                  </Link>
                  <div className="text-base font-bold text-[#222222] dark:text-white mt-2">
                    {formatCurrency(product.price)}
                  </div>
                </div>

                <div className="pt-4 mt-3 border-t border-[#D9D9D9] dark:border-zinc-800/80 flex gap-2">
                  <button
                    onClick={() => handleMoveToCart(product)}
                    className="w-full py-2 px-3 rounded-xl bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white text-xs font-semibold shadow-neon-pink-sm flex items-center justify-center gap-1.5 transition-all active:scale-95 btn-shimmer cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
