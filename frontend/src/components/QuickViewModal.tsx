import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Heart, ShoppingBag, Zap, Check, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { formatCurrency, calculateDiscountPercent } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from './Toast';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onBuyNow: (product: Product, quantity: number, variants: { [key: string]: string }) => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({
  product,
  onClose,
  onBuyNow,
}) => {
  if (!product) return null;

  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>(() => {
    const initial: { [key: string]: string } = {};
    if (product.variants) {
      product.variants.forEach((v) => {
        initial[v.name] = v.options[0];
      });
    }
    return initial;
  });

  const isFavorited = isInWishlist(product.id);
  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);
  const images = [
    product.image,
    ...(product.modelImage && product.modelImage !== product.image ? [product.modelImage] : []),
    ...(product.galleryImages ? product.galleryImages.filter((img) => img !== product.image && img !== product.modelImage) : [])
  ];

  const handleAddToCart = () => {
    if (isAdded) return;
    addToCart(product, quantity, selectedVariants);
    setIsAdded(true);
    showToast({
      type: 'cart',
      title: 'Added to Bag',
      message: `${quantity}x ${product.name} added to your bag.`,
    });
    setTimeout(() => {
      setIsAdded(false);
      onClose();
    }, 900);
  };

  const handleBuyNow = () => {
    onBuyNow(product, quantity, selectedVariants);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        transition={{ type: 'spring', damping: 26, stiffness: 320 }}
        className="relative w-full max-w-4xl bg-white dark:bg-[#121216] rounded-3xl border border-[#D9D9D9] dark:border-[#FF1493]/35 shadow-2xl overflow-hidden z-10 my-8"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black text-white flex items-center justify-center transition-all border border-white/10 active:scale-90"
          aria-label="Close Quick View"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
          {/* Image & Gallery Gallery */}
          <div className="p-6 bg-[#FAFAFC] dark:bg-zinc-950/60 flex flex-col justify-between">
            <div className="relative aspect-square w-full rounded-2xl overflow-hidden bg-zinc-100 dark:bg-black/40 border border-[#D9D9D9] dark:border-zinc-800">
              <img
                src={images[activeImageIndex] || product.image}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              {discountPercent > 0 && (
                <span className="absolute top-3 left-3 px-2.5 py-1 text-xs font-bold rounded-full bg-[#FF1493] text-white shadow-neon-pink-sm">
                  {discountPercent}% OFF
                </span>
              )}
              {product.modelImage && (images[activeImageIndex] === product.modelImage || activeImageIndex === 1) && (
                <div className="absolute bottom-3 left-3 z-10 pointer-events-none">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] text-white shadow-neon-pink-sm flex items-center gap-1.5 backdrop-blur-md">
                    <Sparkles className="w-3 h-3 text-white" />
                    <span>Styled on {product.collection === 'romeo' ? 'Model A' : 'Model B'}</span>
                  </span>
                </div>
              )}
            </div>

            {/* Thumbnail selector */}
            {images.length > 1 && (
              <div className="flex gap-2.5 mt-4 overflow-x-auto pb-1">
                {images.map((img, idx) => {
                  const isModel = product.modelImage && img === product.modelImage;
                  return (
                    <button
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative w-16 h-16 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                        activeImageIndex === idx
                          ? 'border-[#FF1493] shadow-[0_0_10px_#FF1493] scale-105'
                          : 'border-transparent opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover" />
                      {isModel && (
                        <span className="absolute bottom-0.5 right-0.5 px-1 py-0.2 rounded text-[7px] font-bold bg-[#FF1493] text-white">
                          Model
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Details & Actions */}
          <div className="p-6 sm:p-8 flex flex-col justify-between text-[#222222] dark:text-white">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs uppercase tracking-wider font-semibold text-[#FF1493]">
                  {product.collection === 'romeo' ? 'For Your Romeo' : 'For Your Juliet'}
                </span>
                <span className="text-zinc-400">•</span>
                <span className="text-xs text-[#666666] dark:text-zinc-400">{product.category}</span>
              </div>

              <h2 className="text-2xl font-serif font-bold text-[#222222] dark:text-white leading-snug">
                {product.name}
              </h2>
              <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">{product.subtitle}</p>

              {/* Price */}
              <div className="flex items-baseline gap-3 my-4">
                <span className="text-2xl font-bold text-[#222222] dark:text-white">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="text-sm text-[#666666] dark:text-zinc-500 line-through">
                    {formatCurrency(product.originalPrice)}
                  </span>
                )}
                {product.stockStatus === 'in_stock' && (
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                    In Stock & Ready
                  </span>
                )}
              </div>

              <p className="text-sm text-[#666666] dark:text-zinc-300 line-clamp-3 leading-relaxed mb-4">
                {product.description}
              </p>

              {/* Variants */}
              {product.variants &&
                product.variants.map((v) => (
                  <div key={v.name} className="mb-4">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-2">
                      {v.name}: <span className="text-[#222222] dark:text-white font-semibold">{selectedVariants[v.name]}</span>
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {v.options.map((option) => {
                        const isSelected = selectedVariants[v.name] === option;
                        return (
                          <button
                            key={option}
                            onClick={() =>
                              setSelectedVariants((prev) => ({ ...prev, [v.name]: option }))
                            }
                            className={`px-3 py-1.5 text-xs rounded-lg font-medium transition-all active:scale-95 ${
                              isSelected
                                ? 'bg-[#FF1493] text-white shadow-[0_0_10px_rgba(255,20,147,0.4)]'
                                : 'bg-[#F5F5F7] dark:bg-zinc-800/80 text-[#222222] dark:text-zinc-300 border border-[#D9D9D9] dark:border-transparent hover:border-[#FF2E93]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

              {/* Quantity */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                  Quantity:
                </span>
                <div className="flex items-center rounded-xl border border-[#D9D9D9] dark:border-zinc-700 bg-[#F5F5F7] dark:bg-zinc-900/60 overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3 py-1.5 text-[#222222] dark:text-zinc-300 hover:text-[#FF1493] transition-colors active:scale-90"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-sm font-semibold text-[#222222] dark:text-white">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3 py-1.5 text-[#222222] dark:text-zinc-300 hover:text-[#FF1493] transition-colors active:scale-90"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#D9D9D9] dark:border-zinc-800">
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={handleAddToCart}
                  className={`py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all active:scale-95 ${
                    isAdded
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/60 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                      : 'bg-[#FAFAFC] dark:bg-zinc-800 hover:bg-[#FF1493]/10 hover:text-[#FF1493] text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-zinc-700 hover:border-[#FF1493]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-400 animate-badge-pop" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleBuyNow}
                  className="py-3 px-4 rounded-xl text-sm font-semibold bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white shadow-neon-pink-sm flex items-center justify-center gap-2 transition-all active:scale-95 btn-shimmer"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  <span>Buy Now</span>
                </button>
              </div>

              <div className="flex items-center justify-between text-xs text-zinc-400 pt-2">
                <button
                  onClick={() => toggleWishlist(product)}
                  className="flex items-center gap-1.5 hover:text-[#FF1493] transition-colors active:scale-90"
                >
                  <Heart
                    className={`w-4 h-4 ${
                      isFavorited ? 'fill-[#FF1493] text-[#FF1493] animate-heart-pop' : ''
                    }`}
                  />
                  <span>{isFavorited ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <Link
                  to={`/product/${product.slug}`}
                  onClick={onClose}
                  className="text-[#FF1493] hover:underline"
                >
                  View Full Product Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
