import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpDown,
  Heart,
  ChevronDown,
  RotateCcw,
} from 'lucide-react';
import { JULIET_CATEGORIES } from '../data/products';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryFilterBar } from '../components/CategoryFilterBar';
import { Product } from '../types';

interface JulietPageProps {
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export const JulietPage: React.FC<JulietPageProps> = ({ onQuickView, onBuyNow }) => {
  const productSectionRef = useRef<HTMLDivElement | null>(null);
  const { products: PRODUCTS } = useProducts();

  // Filter & Sort state
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc' | 'popularity'>('featured');
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyDiscounted, setOnlyDiscounted] = useState(false);
  const [maxPrice, setMaxPrice] = useState<number>(65000);
  const [selectedOccasion, setSelectedOccasion] = useState<string>('All');

  const scrollToProducts = () => {
    productSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  // Juliet products only
  const julietProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.collection === 'juliet');
  }, [PRODUCTS]);

  // Category dynamic item counts
  const categoryCounts = useMemo(() => {
    const counts: { [key: string]: number } = { All: julietProducts.length };
    JULIET_CATEGORIES.forEach((cat) => {
      if (cat !== 'All') {
        counts[cat] = julietProducts.filter((p) => p.category === cat).length;
      }
    });
    return counts;
  }, [julietProducts]);

  // Filtered & Sorted products
  const filteredProducts = useMemo(() => {
    return julietProducts
      .filter((product) => {
        // Category
        if (selectedCategory !== 'All' && product.category !== selectedCategory) {
          return false;
        }
        // Price
        if (product.price > maxPrice) {
          return false;
        }
        // In stock
        if (onlyInStock && product.stockStatus !== 'in_stock') {
          return false;
        }
        // Discount
        if (onlyDiscounted && (!product.originalPrice || product.originalPrice <= product.price)) {
          return false;
        }
        // Occasion Tag
        if (selectedOccasion !== 'All' && !product.tags.some((t) => t.toLowerCase() === selectedOccasion.toLowerCase())) {
          return false;
        }
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const match =
            product.name.toLowerCase().includes(q) ||
            product.subtitle.toLowerCase().includes(q) ||
            product.description.toLowerCase().includes(q) ||
            product.category.toLowerCase().includes(q) ||
            product.tags.some((t) => t.toLowerCase().includes(q));
          if (!match) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.price - b.price;
        if (sortBy === 'price-desc') return b.price - a.price;
        if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sortBy === 'popularity') return b.reviewCount - a.reviewCount;
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [julietProducts, selectedCategory, maxPrice, onlyInStock, onlyDiscounted, selectedOccasion, searchQuery, sortBy]);

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchQuery.trim() !== '' ||
    onlyInStock ||
    onlyDiscounted ||
    maxPrice < 65000 ||
    selectedOccasion !== 'All';

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setMaxPrice(65000);
    setOnlyInStock(false);
    setOnlyDiscounted(false);
    setSelectedOccasion('All');
    setSortBy('featured');
  };

  return (
    <div className="min-h-screen pt-20 pb-20">
      {/* 1. HERO SECTION WITH CINEMATIC CAMPAIGN BANNER (MODEL B) */}
      <section className="relative min-h-[460px] sm:min-h-[520px] rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 overflow-hidden flex items-center border border-[#D9D9D9] dark:border-[#FF1493]/25 shadow-2xl">
        {/* Cinematic Campaign Photography */}
        <div className="absolute inset-0">
          <img
            src="/images/models/juliet-hero.jpg"
            alt="Juliet Collection - Campaign Hero"
            className="w-full h-full object-cover object-center lg:object-top"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0508]/95 via-[#0a0508]/80 to-transparent sm:w-3/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0508] via-transparent to-black/30" />
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 relative z-10 w-full text-left">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-black/70 border border-[#FF1493]/50 shadow-juliet-glow mb-4 backdrop-blur-md">
            <Heart className="w-3.5 h-3.5 fill-[#FF1493] text-[#FF1493]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-pink-200">
              The Lady's Sanctuary — Campaign Editorial
            </span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight drop-shadow-md">
            For Your Juliet.
          </h1>
          <p className="text-base sm:text-lg text-pink-100/90 max-w-md mt-3 font-light drop-shadow">
            Something beautiful for someone extraordinary. Fine jewelry, pure silk gowns, handbags, and romantic surprises.
          </p>

          <div className="mt-8">
            <button
              onClick={scrollToProducts}
              className="py-3.5 px-8 rounded-2xl bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white font-semibold text-xs uppercase tracking-wider shadow-juliet-glow hover:shadow-neon-pink-lg transition-all inline-flex items-center gap-2 active:scale-95"
            >
              <span>Explore Juliet's Gifts ({julietProducts.length} Treasures)</span>
              <ChevronDown className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>
      </section>

      {/* 2. MODERN CATEGORY BUTTONS & FILTER BAR */}
      <CategoryFilterBar
        categories={JULIET_CATEGORIES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        collection="juliet"
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        sortBy={sortBy}
        onSortChange={setSortBy}
        maxPrice={maxPrice}
        defaultMaxPrice={65000}
        onMaxPriceChange={setMaxPrice}
        onlyInStock={onlyInStock}
        onToggleInStock={setOnlyInStock}
        onlyDiscounted={onlyDiscounted}
        onToggleDiscounted={setOnlyDiscounted}
        onResetFilters={resetFilters}
        hasActiveFilters={hasActiveFilters}
      />

      {/* 3. PRODUCT LISTING */}
      <section ref={productSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

        {/* Product Grid with Smooth Layout Animation */}
        {filteredProducts.length > 0 ? (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredProducts.map((product) => (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.25 }}
                >
                  <ProductCard
                    product={product}
                    onQuickView={onQuickView}
                    onBuyNow={onBuyNow}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          /* Empty state */
          <div className="text-center py-20 px-4 rounded-3xl bg-white dark:bg-[#140810] border border-[#D9D9D9] dark:border-pink-900/40 max-w-lg mx-auto shadow-sm">
            <div className="w-16 h-16 rounded-full bg-pink-50 dark:bg-pink-950/60 border border-pink-200 dark:border-pink-900 flex items-center justify-center text-[#FF1493] dark:text-pink-400 mx-auto mb-4">
              <Heart className="w-8 h-8 fill-pink-100 dark:fill-pink-900/40 stroke-1" />
            </div>
            <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white mb-2">
              No matching items found for Juliet
            </h3>
            <p className="text-xs text-[#666666] dark:text-pink-200/70 mb-6 max-w-sm mx-auto">
              We couldn't find any products matching your specific combination of filters.
            </p>
            <button
              onClick={resetFilters}
              className="py-2.5 px-6 rounded-xl bg-gradient-to-r from-[#FF1493] to-[#FF4FA3] hover:from-[#FF2A9D] hover:to-[#FF69B4] text-white text-xs font-semibold shadow-[0_0_15px_rgba(255,20,147,0.4)] transition-all cursor-pointer"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
