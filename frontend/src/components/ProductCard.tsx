import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Eye, Zap, Star, Check } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, calculateDiscountPercent } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from './Toast';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
  onBuyNow?: (product: Product) => void;
  minimal?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onQuickView,
  onBuyNow,
  minimal = false,
}) => {
  const { addToCart, setQuickOrderProduct, setIsCartOpen } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [isAdded, setIsAdded] = useState(false);
  const [floatingHearts, setFloatingHearts] = useState<{ id: number; x: number; y: number }[]>([]);
  const isFavorited = isInWishlist(product.id);
  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (isAdded) return; // Prevent duplicate rapid clicks

    // Default first variant if exists
    const initialVariants: { [key: string]: string } = {};
    if (product.variants) {
      product.variants.forEach((v) => {
        initialVariants[v.name] = v.options[0];
      });
    }

    addToCart(product, 1, initialVariants);
    setIsAdded(true);

    showToast({
      type: 'cart',
      title: 'Added to Bag',
      message: `${product.name} is in your shopping bag.`,
    });

    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Trigger floating heart burst particles if adding
    if (!isFavorited) {
      const newParticles = [
        { id: Date.now() + 1, x: -12, y: -25 },
        { id: Date.now() + 2, x: 0, y: -35 },
        { id: Date.now() + 3, x: 14, y: -28 },
      ];
      setFloatingHearts(newParticles);
      setTimeout(() => setFloatingHearts([]), 850);
    }

    toggleWishlist(product);

    showToast({
      type: 'wishlist',
      title: isFavorited ? 'Removed from Wishlist' : 'Saved to Wishlist',
      message: isFavorited
        ? `${product.name} removed from your list.`
        : `${product.name} saved for your lover.`,
    });
  };

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const initialVariants: { [key: string]: string } = {};
    if (product.variants) {
      product.variants.forEach((v) => {
        initialVariants[v.name] = v.options[0];
      });
    }

    if (onBuyNow) {
      onBuyNow(product);
    } else {
      setQuickOrderProduct({
        product,
        quantity: 1,
        selectedVariants: initialVariants,
      });
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group relative rounded-2xl bg-white dark:bg-[#141418] border border-[#D9D9D9] dark:border-white/[0.08] hover:border-[#FF2E93] dark:hover:border-[#FF2E93]/70 transition-all duration-300 flex flex-col justify-between overflow-hidden shadow-sm hover:shadow-[0_8px_25px_rgba(255,46,147,0.15)] dark:hover:shadow-neon-pink-sm"
    >
      {/* Image container: 4:5 aspect ratio in minimal mode, 1:1 square in full mode */}
      <div className={`relative w-full overflow-hidden bg-[#FAFAFC] dark:bg-zinc-900/60 ${
        minimal ? 'aspect-[4/5] border-b border-[#D9D9D9] dark:border-white/[0.06]' : 'aspect-square'
      }`}>
        {/* Product Image Link with Clean Product-Only default & Model Preview on Hover */}
        <Link to={`/product/${product.slug}`} className="block w-full h-full relative overflow-hidden bg-transparent dark:bg-black/40">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=80';
            }}
            className={`w-full h-full object-cover object-center transition-all duration-700 ease-out group-hover:scale-105 ${
              product.modelImage ? 'group-hover:opacity-0' : ''
            }`}
          />
          {product.modelImage && (
            <img
              src={product.modelImage}
              alt={`${product.name} styled on model`}
              loading="lazy"
              onError={(e) => {
                (e.target as HTMLImageElement).src = product.image;
              }}
              className="absolute inset-0 w-full h-full object-cover object-center opacity-0 group-hover:opacity-100 transition-all duration-700 ease-out scale-105 group-hover:scale-100"
            />
          )}
        </Link>

        {/* Collection & Discount Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
          {minimal ? (
            /* Single clean glassmorphic tag in minimal mode */
            <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wider uppercase rounded-full bg-white/90 dark:bg-black/65 text-[#222222] dark:text-zinc-200 backdrop-blur-md border border-[#D9D9D9] dark:border-white/10 shadow-sm">
              {product.collection === 'romeo' ? 'Romeo' : 'Juliet'}
            </span>
          ) : (
            /* Standard full badges */
            <>
              {product.collection === 'romeo' ? (
                <span className="px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase rounded-full bg-white/95 dark:bg-[#121217]/90 text-[#222222] dark:text-zinc-200 border border-[#D9D9D9] dark:border-zinc-700/60 shadow-sm backdrop-blur-sm">
                  For Romeo
                </span>
              ) : (
                <span className="px-2.5 py-0.5 text-[11px] font-semibold tracking-wider uppercase rounded-full bg-[#FF2E93] text-white shadow-[0_0_10px_rgba(255,46,147,0.4)] backdrop-blur-sm">
                  For Juliet
                </span>
              )}

              {discountPercent > 0 && (
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-full bg-emerald-500 text-white backdrop-blur-sm shadow-sm">
                  {discountPercent}% OFF
                </span>
              )}
            </>
          )}
        </div>

        {/* Wishlist Button with Burst Particles */}
        <div className="absolute top-3 right-3 z-10">
          <button
            onClick={handleToggleWishlist}
            aria-label={isFavorited ? 'Remove from wishlist' : 'Add to wishlist'}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-md active:scale-90 ${
              isFavorited
                ? 'bg-[#FF2E93] text-white shadow-[0_0_14px_rgba(255,46,147,0.5)] scale-105'
                : 'bg-white/80 dark:bg-black/50 text-[#222222] dark:text-white/80 hover:text-[#FF2E93] hover:bg-white dark:hover:bg-black/80 hover:scale-105 border border-[#D9D9D9] dark:border-transparent shadow-sm'
            }`}
          >
            <Heart
              className={`w-4 h-4 transition-transform duration-300 ${
                isFavorited ? 'fill-white stroke-white animate-heart-pop' : ''
              }`}
            />
          </button>

          {/* Floating Heart Burst Particles */}
          <AnimatePresence>
            {floatingHearts.map((h) => (
              <motion.div
                key={h.id}
                initial={{ opacity: 1, scale: 0.6, x: 0, y: 0 }}
                animate={{ opacity: 0, scale: 1.3, x: h.x, y: h.y }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.75, ease: 'easeOut' }}
                className="absolute top-2 left-2 pointer-events-none text-[#FF2E93]"
              >
                <Heart className="w-4 h-4 fill-[#FF2E93]" />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Quick View Trigger on Hover (Desktop) */}
        {onQuickView && (
          <div className="absolute inset-x-0 bottom-3 px-3 hidden sm:flex justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-10">
            <button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onQuickView(product);
              }}
              className="w-full py-2 px-3 rounded-xl bg-white/95 dark:bg-black/85 hover:bg-white dark:hover:bg-black text-[#222222] dark:text-white text-xs font-medium flex items-center justify-center gap-1.5 backdrop-blur-md border border-[#D9D9D9] dark:border-white/10 hover:border-[#FF2E93] transition-all shadow-md active:scale-95 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5 text-[#FF2E93]" />
              <span>Quick View</span>
            </button>
          </div>
        )}
      </div>

      {/* Product Content */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-[#666666] dark:text-zinc-400 mb-1">
            <span className="text-[11px] uppercase tracking-wider font-medium">{product.category}</span>
            {!minimal && product.rating && (
              <span className="flex items-center gap-1 text-amber-500 font-medium">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span className="text-[#222222] dark:text-zinc-200">{product.rating}</span>
                <span className="text-[#666666] dark:text-zinc-500 text-[11px]">({product.reviewCount})</span>
              </span>
            )}
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="block text-sm sm:text-base font-semibold text-[#222222] dark:text-white hover:text-[#FF2E93] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>

          {!minimal && (
            <p className="text-xs text-[#666666] dark:text-zinc-400 line-clamp-1 mt-1 font-normal">
              {product.subtitle}
            </p>
          )}
        </div>

        {/* Price and Action Buttons */}
        {minimal ? (
          /* Minimal luxury row: Price + Sleek single Quick Add button */
          <div className="mt-3.5 pt-3 border-t border-[#D9D9D9] dark:border-white/[0.06] flex items-center justify-between gap-3">
            <div>
              <span className="text-sm sm:text-base font-bold text-[#222222] dark:text-white">
                {formatCurrency(product.price)}
              </span>
            </div>

            <button
              onClick={handleAddToCart}
              className={`py-2 px-3.5 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-200 flex items-center gap-1.5 active:scale-95 cursor-pointer ${
                isAdded
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/40 shadow-sm'
                  : 'bg-[#FAFAFC] dark:bg-white/[0.04] text-[#222222] dark:text-zinc-300 hover:text-white hover:bg-[#FF2E93] border border-[#D9D9D9] dark:border-white/10 hover:border-[#FF2E93]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Quick Add</span>
                </>
              )}
            </button>
          </div>
        ) : (
          /* Standard dual buttons for full pages */
          <div className="mt-4 pt-3 border-t border-[#D9D9D9] dark:border-zinc-800/60 flex flex-col gap-3">
            <div className="flex items-baseline justify-between">
              <div className="flex items-baseline gap-2">
                <span className="text-base sm:text-lg font-bold text-[#222222] dark:text-white">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-xs text-[#666666] dark:text-zinc-500 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
              </div>
              <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">In Stock</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={handleAddToCart}
                className={`w-full py-2 px-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer ${
                  isAdded
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/50 shadow-sm'
                    : 'bg-[#FAFAFC] hover:bg-[#FF2E93]/10 hover:text-[#FF2E93] text-[#222222] dark:bg-zinc-800/80 dark:text-zinc-200 border border-[#D9D9D9] dark:border-zinc-700/60 hover:border-[#FF2E93]'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 animate-badge-pop" />
                    <span className="truncate">Added to Cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="truncate">Add to Cart</span>
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full py-2 px-2.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white shadow-[0_0_15px_rgba(255,46,147,0.35)] flex items-center justify-center gap-1.5 transition-all active:scale-95 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5 fill-white" />
                <span>Buy Now</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};
