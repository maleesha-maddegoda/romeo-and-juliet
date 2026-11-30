import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  ShoppingBag,
  Zap,
  Star,
  Truck,
  ShieldCheck,
  RotateCcw,
  Sparkles,
  Gift,
  Check,
  Maximize2,
  X,
  ChevronDown,
  ChevronUp,
  FileText,
  Feather,
  Info,
} from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { formatCurrency, calculateDiscountPercent } from '../utils/format';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useToast } from '../components/Toast';
import { Product } from '../types';

interface ProductDetailPageProps {
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product, quantity: number, variants: { [key: string]: string }) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  onQuickView,
  onBuyNow,
}) => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const { showToast } = useToast();
  const { products: PRODUCTS } = useProducts();

  const product = PRODUCTS.find((p) => p.slug === slug);

  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariants, setSelectedVariants] = useState<{ [key: string]: string }>({});
  const [isAdded, setIsAdded] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  // Handwritten Note Collapsible State
  const [isGiftNoteOpen, setIsGiftNoteOpen] = useState(false);
  const [customGiftMessage, setCustomGiftMessage] = useState('');

  // Accordion open/close state
  const [openAccordion, setOpenAccordion] = useState<'story' | 'specs' | 'delivery' | null>('story');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setActiveImageIndex(0);
    setQuantity(1);
    setIsGiftNoteOpen(false);
    setCustomGiftMessage('');

    if (product?.variants) {
      const initial: { [key: string]: string } = {};
      product.variants.forEach((v) => {
        initial[v.name] = v.options[0];
      });
      setSelectedVariants(initial);
    }
  }, [slug, product]);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-serif font-bold text-[#222222] dark:text-white mb-4">
          Gift Selection Not Found
        </h2>
        <p className="text-sm text-[#666666] dark:text-zinc-400 mb-8 max-w-md mx-auto">
          The romantic gift you are searching for may have been archived or is currently being curated.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center py-3 px-8 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white font-semibold text-xs uppercase tracking-wider shadow-neon-pink-sm"
        >
          Return to Collections
        </Link>
      </div>
    );
  }

  const isFavorited = isInWishlist(product.id);
  const discountPercent = calculateDiscountPercent(product.price, product.originalPrice);

  // Strictly curated gallery images belonging to this product
  const gallery = [
    product.image,
    ...(product.modelImage && product.modelImage !== product.image ? [product.modelImage] : []),
    ...(product.galleryImages
      ? product.galleryImages.filter((img) => img !== product.image && img !== product.modelImage)
      : []),
  ];

  // Related products from the same collection
  const relatedProducts = PRODUCTS.filter(
    (p) => p.collection === product.collection && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    if (isAdded) return;
    addToCart(product, quantity, selectedVariants);
    setIsAdded(true);
    showToast(`${quantity}x ${product.name} added to your shopping bag.`, 'cart');
    setTimeout(() => {
      setIsAdded(false);
    }, 1800);
  };

  const handleToggleWishlist = () => {
    toggleWishlist(product);
    showToast(
      isFavorited
        ? `${product.name} removed from wishlist.`
        : `${product.name} saved to your romantic wishlist.`,
      'wishlist'
    );
  };

  const handleBuyNow = () => {
    onBuyNow(product, quantity, selectedVariants);
  };

  const collectionPath = product.collection === 'romeo' ? '/for-your-romeo' : '/for-your-juliet';
  const collectionLabel = product.collection === 'romeo' ? 'For Your Romeo' : 'For Your Juliet';

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-24 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* 1. MINIMALIST EDITORIAL BREADCRUMB */}
        {/* ========================================================= */}
        <nav aria-label="Breadcrumb" className="mb-8 sm:mb-10">
          <ol className="flex items-center space-x-2 text-xs text-[#666666] dark:text-zinc-400 font-sans tracking-wide">
            <li>
              <Link to="/" className="hover:text-[#FF2E93] dark:hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li className="text-[#D9D9D9] dark:text-zinc-600">/</li>
            <li>
              <Link to={collectionPath} className="hover:text-[#FF2E93] transition-colors">
                {collectionLabel}
              </Link>
            </li>
            <li className="text-[#D9D9D9] dark:text-zinc-600">/</li>
            <li>
              <Link
                to={`${collectionPath}?category=${encodeURIComponent(product.category)}`}
                className="hover:text-[#FF2E93] transition-colors"
              >
                {product.category}
              </Link>
            </li>
            <li className="text-[#D9D9D9] dark:text-zinc-600 hidden sm:inline">/</li>
            <li className="text-[#222222] dark:text-zinc-200 font-medium truncate max-w-xs hidden sm:inline">
              {product.name}
            </li>
          </ol>
        </nav>

        {/* ========================================================= */}
        {/* 2. 12-COLUMN ASYMMETRIC EDITORIAL SPLIT */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          
          {/* ======================================================= */}
          {/* LEFT: PURE, UNINTERRUPTED PRODUCT GALLERY (COL 7) */}
          {/* ======================================================= */}
          <div className="lg:col-span-7">
            <div className="flex flex-col-reverse sm:flex-row gap-4 sm:gap-5 items-start">
              
              {/* Vertical Thumbnail Strip (Left of main image on desktop, below on mobile) */}
              {gallery.length > 1 && (
                <div className="w-full sm:w-20 lg:w-22 shrink-0 flex flex-row sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto no-scrollbar py-1">
                  {gallery.map((img, idx) => {
                    const isSelected = activeImageIndex === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        className={`relative aspect-square w-16 sm:w-full rounded-xl overflow-hidden cursor-pointer transition-all duration-200 shrink-0 ${
                          isSelected
                            ? 'border-[1.5px] border-[#FF2E93] shadow-[0_0_12px_rgba(255,46,147,0.35)] scale-[1.02]'
                            : 'border border-[#D9D9D9] dark:border-white/10 opacity-60 hover:opacity-100 hover:border-[#FF2E93]/50'
                        }`}
                      >
                        <img
                          src={img}
                          alt={`${product.name} view ${idx + 1}`}
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=80';
                          }}
                          className="w-full h-full object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Main Stage Image (Pure, Clean, Uninterrupted — No Overlay Badges) */}
              <div
                onClick={() => setIsLightboxOpen(true)}
                className="relative flex-1 aspect-square sm:aspect-[4/5] w-full rounded-2xl sm:rounded-3xl overflow-hidden bg-black/[0.02] dark:bg-zinc-900/40 border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm group cursor-zoom-in"
              >
                <img
                  src={gallery[activeImageIndex] || product.image}
                  alt={product.name}
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=80';
                  }}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Subtle Minimal Zoom Trigger (Bottom Right on Hover Only) */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsLightboxOpen(true);
                  }}
                  className="absolute bottom-4 right-4 p-2.5 rounded-full bg-black/40 hover:bg-black/80 text-white backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-105 active:scale-95 z-10"
                  aria-label="Expand image"
                >
                  <Maximize2 className="w-4 h-4 text-white" />
                </button>
              </div>

            </div>
          </div>

          {/* ======================================================= */}
          {/* RIGHT: STICKY DE-BOXED EDITORIAL PURCHASE PANEL (COL 5) */}
          {/* ======================================================= */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 self-start space-y-6 text-[#222222] dark:text-white">
            
            {/* ----------------------------------------------------- */}
            {/* A. HEADER & PRICE BLOCK */}
            {/* ----------------------------------------------------- */}
            <div className="border-b border-[#D9D9D9] dark:border-white/10 pb-6">
              
              {/* Top Micro-Row: Category on left, subtle rating on right */}
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="uppercase tracking-[0.18em] font-semibold text-[11px] text-[#FF2E93] font-sans">
                  {product.collection === 'romeo' ? 'For Romeo' : 'For Juliet'} • {product.category}
                </span>
                <div className="flex items-center gap-1.5 text-xs text-[#666666] dark:text-zinc-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="font-semibold text-[#222222] dark:text-white">{product.rating}</span>
                  <span className="text-[#888888] dark:text-zinc-500 font-light">({product.reviewCount} Reviews)</span>
                </div>
              </div>

              {/* Large Refined Serif Product Title */}
              <h1 className="text-3xl lg:text-4xl font-serif font-bold tracking-tight text-[#222222] dark:text-white leading-[1.18] mt-2 mb-2">
                {product.name}
              </h1>

              {/* Understated Subtitle */}
              {product.subtitle && (
                <p className="text-xs sm:text-sm text-[#666666] dark:text-white/65 font-light leading-relaxed mb-4">
                  {product.subtitle}
                </p>
              )}

              {/* Inline Typography Price Row */}
              <div className="flex items-baseline gap-3 pt-2">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white">
                  {formatCurrency(product.price)}
                </span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <>
                    <span className="text-sm text-[#888888] dark:text-zinc-500 line-through font-sans">
                      {formatCurrency(product.originalPrice)}
                    </span>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF2E93] font-sans">
                      {discountPercent}% OFF
                    </span>
                  </>
                )}
              </div>

              {/* Subtle Stock & Discreet Arrival Line */}
              <div className="flex items-center gap-2 mt-3 text-xs text-[#666666] dark:text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>In stock, ready for discreet romantic delivery</span>
              </div>

            </div>

            {/* ----------------------------------------------------- */}
            {/* B. REFINED RECTANGULAR VARIANT SELECTOR */}
            {/* ----------------------------------------------------- */}
            {product.variants && product.variants.length > 0 && (
              <div className="border-b border-[#D9D9D9] dark:border-white/10 pb-6 space-y-4">
                {product.variants.map((v) => (
                  <div key={v.name}>
                    <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-2">
                      <span>{v.name}</span>
                      <span className="text-[#222222] dark:text-white font-medium capitalize">
                        {selectedVariants[v.name]}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {v.options.map((option) => {
                        const isSelected = selectedVariants[v.name] === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setSelectedVariants((prev) => ({ ...prev, [v.name]: option }))
                            }
                            className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer ${
                              isSelected
                                ? 'border-[1.5px] border-[#FF2E93] bg-[#FF2E93]/10 text-[#FF2E93] font-semibold'
                                : 'border border-[#D9D9D9] dark:border-white/10 bg-[#FAFAFC] dark:bg-white/[0.03] text-[#222222] dark:text-zinc-300 hover:border-[#FF2E93]/60'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* ----------------------------------------------------- */}
            {/* C. COMPLIMENTARY GIFTING TOUCH (COLLAPSIBLE NOTE) */}
            {/* ----------------------------------------------------- */}
            <div className="border-b border-[#D9D9D9] dark:border-white/10 pb-6">
              <button
                type="button"
                onClick={() => setIsGiftNoteOpen(!isGiftNoteOpen)}
                className="w-full flex items-center justify-between text-left text-xs font-semibold text-[#222222] dark:text-white hover:text-[#FF2E93] dark:hover:text-[#FF2E93] transition-colors py-1 cursor-pointer group"
              >
                <div className="flex items-center gap-2">
                  <Feather className="w-4 h-4 text-[#FF2E93] group-hover:scale-110 transition-transform" />
                  <span>Add Complimentary Handwritten Note & Wax Seal</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#666666] dark:text-zinc-400 transition-transform duration-200 ${
                    isGiftNoteOpen ? 'rotate-180 text-[#FF2E93]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isGiftNoteOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden pt-3"
                  >
                    <div className="p-4 rounded-xl bg-[#FFFDF9] dark:bg-[#161412] border border-[#FF2E93]/30 shadow-inner space-y-2">
                      <div className="flex items-center justify-between text-[11px] text-[#888888] dark:text-zinc-400">
                        <span className="font-serif italic">Sealed in heavy cotton cardstock</span>
                        <span className="text-[#FF2E93] font-mono text-[10px]">Complimentary</span>
                      </div>
                      <textarea
                        rows={3}
                        value={customGiftMessage}
                        onChange={(e) => setCustomGiftMessage(e.target.value)}
                        placeholder="Write your secret love message or anniversary wishes (will be transcribed onto 300 GSM cotton rag cardstock and sealed with hot pink wax)..."
                        className="w-full p-2.5 rounded-lg bg-white dark:bg-[#1f1d19] border border-[#D9D9D9] dark:border-white/10 text-xs text-[#222222] dark:text-zinc-200 placeholder-[#999999] dark:placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#FF2E93] resize-none"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* ----------------------------------------------------- */}
            {/* D. STREAMLINED ACTION BAR (NO REDUNDANT BUTTONS) */}
            {/* ----------------------------------------------------- */}
            <div className="border-b border-[#D9D9D9] dark:border-white/10 pb-6 space-y-3">
              
              {/* Row 1: Quantity Stepper + Luminous ADD TO BAG + Square Heart */}
              <div className="flex items-center gap-3">
                
                {/* Compact Stepper */}
                <div className="inline-flex items-center rounded-xl border border-[#D9D9D9] dark:border-white/10 bg-[#FAFAFC] dark:bg-white/[0.04] p-1 h-12 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-8 h-full flex items-center justify-center text-sm font-semibold text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-xs font-bold text-[#222222] dark:text-white">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="w-8 h-full flex items-center justify-center text-sm font-semibold text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>

                {/* Primary ADD TO BAG Button */}
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex-1 h-12 px-6 rounded-xl font-semibold text-xs uppercase tracking-widest transition-all duration-300 flex items-center justify-center gap-2 active:scale-98 cursor-pointer ${
                    isAdded
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/50'
                      : 'bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white shadow-[0_0_20px_rgba(255,46,147,0.45)] hover:shadow-[0_0_28px_rgba(255,46,147,0.65)]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-500" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-white" />
                      <span>Add to Bag</span>
                    </>
                  )}
                </button>

                {/* Square Wishlist Heart Button */}
                <button
                  type="button"
                  onClick={handleToggleWishlist}
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-all duration-200 active:scale-95 cursor-pointer shrink-0 ${
                    isFavorited
                      ? 'border-[#FF2E93] bg-[#FF2E93]/15 text-[#FF2E93] shadow-[0_0_12px_rgba(255,46,147,0.3)]'
                      : 'border-[#D9D9D9] dark:border-white/10 bg-[#FAFAFC] dark:bg-white/[0.04] text-[#666666] dark:text-zinc-300 hover:border-[#FF2E93] hover:text-[#FF2E93]'
                  }`}
                  aria-label={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-[#FF2E93]' : ''}`} />
                </button>
              </div>

              {/* Row 2: Understated Full-Width Monochrome Outline Button for Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                className="w-full h-11 px-4 rounded-xl text-xs font-semibold uppercase tracking-wider border border-[#222222] dark:border-white/20 hover:border-[#FF2E93] hover:text-[#FF2E93] dark:hover:border-[#FF2E93] dark:hover:text-[#FF2E93] text-[#222222] dark:text-white transition-all bg-transparent active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>Buy Now — Express Checkout</span>
              </button>

            </div>

            {/* ----------------------------------------------------- */}
            {/* E. INLINE HAIRLINE ACCORDIONS */}
            {/* ----------------------------------------------------- */}
            <div className="space-y-0 divide-y divide-[#D9D9D9] dark:divide-white/10 text-xs">
              
              {/* Accordion 1: The Story & Intimate Touch */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'story' ? null : 'story')}
                  className="w-full flex items-center justify-between text-left font-semibold uppercase tracking-wider text-[#222222] dark:text-white hover:text-[#FF2E93] dark:hover:text-[#FF2E93] transition-colors cursor-pointer"
                >
                  <span>The Story & Intimate Touch</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#666666] dark:text-zinc-400 transition-transform duration-200 ${
                      openAccordion === 'story' ? 'rotate-180 text-[#FF2E93]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openAccordion === 'story' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pt-3 text-[#666666] dark:text-zinc-300 font-light leading-relaxed space-y-3"
                    >
                      <p>{product.description}</p>
                      {product.romanticNote && (
                        <div className="pt-2 border-t border-[#D9D9D9]/60 dark:border-white/5 flex items-start gap-2 text-xs italic text-[#222222] dark:text-white">
                          <Sparkles className="w-4 h-4 text-[#FF2E93] shrink-0 mt-0.5" />
                          <span>"{product.romanticNote}"</span>
                        </div>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 2: Specifications & Craftsmanship */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'specs' ? null : 'specs')}
                  className="w-full flex items-center justify-between text-left font-semibold uppercase tracking-wider text-[#222222] dark:text-white hover:text-[#FF2E93] dark:hover:text-[#FF2E93] transition-colors cursor-pointer"
                >
                  <span>Specifications & Craftsmanship</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#666666] dark:text-zinc-400 transition-transform duration-200 ${
                      openAccordion === 'specs' ? 'rotate-180 text-[#FF2E93]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openAccordion === 'specs' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pt-3"
                    >
                      <div className="divide-y divide-[#D9D9D9]/60 dark:divide-white/5">
                        {Object.entries(product.specifications).map(([key, val]) => (
                          <div key={key} className="py-2 flex justify-between items-center text-xs">
                            <span className="text-[#666666] dark:text-zinc-400 font-medium">{key}</span>
                            <span className="text-[#222222] dark:text-white font-semibold text-right">{val}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accordion 3: Discreet Delivery & Returns */}
              <div className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenAccordion(openAccordion === 'delivery' ? null : 'delivery')}
                  className="w-full flex items-center justify-between text-left font-semibold uppercase tracking-wider text-[#222222] dark:text-white hover:text-[#FF2E93] dark:hover:text-[#FF2E93] transition-colors cursor-pointer"
                >
                  <span>Discreet Delivery & Returns</span>
                  <ChevronDown
                    className={`w-4 h-4 text-[#666666] dark:text-zinc-400 transition-transform duration-200 ${
                      openAccordion === 'delivery' ? 'rotate-180 text-[#FF2E93]' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {openAccordion === 'delivery' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden pt-3 text-[#666666] dark:text-zinc-300 font-light space-y-2 text-xs leading-relaxed"
                    >
                      <p>
                        <strong className="text-[#222222] dark:text-white font-semibold">Insured Courier:</strong> {product.deliveryEstimate || '1-2 Days in Colombo & suburbs • 2-3 Days Islandwide.'}
                      </p>
                      <p>
                        <strong className="text-[#222222] dark:text-white font-semibold">100% Secret Packaging:</strong> Heavy unmarked matte-black outer box with zero logos or descriptions to preserve romantic surprise.
                      </p>
                      <p>
                        <strong className="text-[#222222] dark:text-white font-semibold">Hassle-Free Exchanges:</strong> 7-day concierge size exchange guarantee across Sri Lanka.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>

          </div>

        </div>

        {/* ========================================================= */}
        {/* 3. BELOW THE FOLD: "COMPLETE THE SURPRISE" (RELATED GIFTS) */}
        {/* ========================================================= */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 sm:mt-28 pt-12 sm:pt-16 border-t border-[#D9D9D9] dark:border-white/10">
            <div className="text-center max-w-xl mx-auto mb-10 sm:mb-12">
              <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#FF2E93]">
                CURATED ROMANTIC PAIRINGS
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white mt-1">
                Complete the Surprise
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 font-light mt-2">
                Thoughtfully curated companion pieces designed to heighten their unboxing ritual.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((relProduct) => (
                <ProductCard
                  key={relProduct.id}
                  product={relProduct}
                  onQuickView={onQuickView}
                  onBuyNow={(p) => onBuyNow(p, 1, {})}
                />
              ))}
            </div>
          </div>
        )}

      </div>

      {/* ========================================================= */}
      {/* 4. CLICK-TO-ZOOM LIGHTBOX MODAL */}
      {/* ========================================================= */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          >
            <button
              onClick={() => setIsLightboxOpen(false)}
              className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors z-20 cursor-pointer"
              aria-label="Close zoom preview"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-zinc-950 flex flex-col items-center justify-center p-2"
            >
              <img
                src={gallery[activeImageIndex] || product.image}
                alt={product.name}
                className="w-full h-auto max-h-[82vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
