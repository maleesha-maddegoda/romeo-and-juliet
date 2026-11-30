import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  ArrowUpDown,
  RotateCcw,
  X,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Gift,
  Watch,
  Gem,
  Shirt,
  ShoppingBag,
  Heart,
  Briefcase,
  Compass,
} from 'lucide-react';

const SORT_OPTIONS: { value: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'popularity'; label: string }[] = [
  { value: 'featured', label: 'Featured First' },
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Most Popular' },
];

export interface CategoryFilterBarProps {
  // Category Navigation
  categories: readonly string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  categoryCounts?: Record<string, number>;
  totalCount?: number;
  filteredCount?: number;
  collection: 'romeo' | 'juliet';
  itemUnitName?: string;

  // Search
  searchQuery: string;
  onSearchChange: (query: string) => void;

  // Sort
  sortBy: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'popularity';
  onSortChange: (sort: 'featured' | 'newest' | 'price-asc' | 'price-desc' | 'popularity') => void;

  // Filters
  maxPrice: number;
  defaultMaxPrice: number;
  onMaxPriceChange: (price: number) => void;

  onlyInStock: boolean;
  onToggleInStock: (val: boolean) => void;

  onlyDiscounted: boolean;
  onToggleDiscounted: (val: boolean) => void;

  selectedOccasion?: string;
  onSelectOccasion?: (occasion: string) => void;
  occasionOptions?: string[];

  // Reset
  onResetFilters: () => void;
  hasActiveFilters: boolean;
}

export const getCategoryDisplayLabel = (cat: string): string => {
  switch (cat) {
    case 'Fashion & Clothing':
      return 'Fashion';
    case 'Grooming & Personal Care':
      return 'Grooming';
    case 'Wallets & Belts':
      return 'Wallets';
    case 'Dresses & Fashion':
      return 'Dresses';
    case 'Beauty & Skincare':
      return 'Beauty';
    case 'Gadgets & Lifestyle':
      return 'Lifestyle';
    case 'Gifts & Special Collections':
      return 'Gifts';
    default:
      return cat;
  }
};

const getCategoryIcon = (cat: string) => {
  const norm = cat.toLowerCase();
  if (norm === 'all') return Sparkles;
  if (norm.includes('fashion') || norm.includes('clothing') || norm.includes('dress')) return Shirt;
  if (norm.includes('watch')) return Watch;
  if (norm.includes('jewel') || norm.includes('accessor')) return Gem;
  if (norm.includes('wallet') || norm.includes('belt') || norm.includes('leather')) return Briefcase;
  if (norm.includes('handbag')) return ShoppingBag;
  if (norm.includes('gift')) return Gift;
  if (norm.includes('lifestyle') || norm.includes('gadget')) return Compass;
  if (norm.includes('beauty') || norm.includes('groom')) return Sparkles;
  if (norm.includes('shoe')) return ShoppingBag;
  return Sparkles;
};

export const CategoryFilterBar: React.FC<CategoryFilterBarProps> = ({
  categories,
  selectedCategory,
  onSelectCategory,
  collection,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  maxPrice,
  defaultMaxPrice,
  onMaxPriceChange,
  onlyInStock,
  onToggleInStock,
  onlyDiscounted,
  onToggleDiscounted,
  onResetFilters,
  hasActiveFilters,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Custom luxury sort dropdown state
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortDropdownRef.current && !sortDropdownRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 6);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 8);
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener('resize', checkScroll);
    const timer = setTimeout(checkScroll, 100);
    return () => {
      window.removeEventListener('resize', checkScroll);
      clearTimeout(timer);
    };
  }, [categories, selectedCategory]);

  const scroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -320 : 320;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    setTimeout(checkScroll, 350);
  };

  // Smooth mouse-wheel horizontal scroll
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const el = scrollRef.current;
    if (!el) return;
    if (Math.abs(e.deltaX) === 0 && e.deltaY !== 0) {
      el.scrollBy({ left: e.deltaY * 0.9, behavior: 'smooth' });
      setTimeout(checkScroll, 150);
    }
  };

  const collectionPlaceholder =
    collection === 'romeo' ? "Search Romeo's gifts..." : "Search Juliet's gifts...";

  return (
    <div className="sticky top-20 z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
      
      {/* Sleek, Modern, Borderless Two-Tier Control Bar */}
      <div className="rounded-3xl backdrop-blur-xl bg-white/75 dark:bg-[#101015]/80 shadow-lg shadow-black/[0.03] dark:shadow-black/50 p-3 sm:p-4 space-y-3 sm:space-y-4 transition-colors">
        
        {/* ========================================================= */}
        {/* TIER 1: ENLARGED BORDERLESS CATEGORY PILL NAVIGATION */}
        {/* ========================================================= */}
        <div className="relative flex items-center px-1">
          
          {/* Left Edge Fade Mask */}
          <div
            className={`pointer-events-none absolute left-0 top-0 bottom-0 w-10 bg-gradient-to-r from-white/90 dark:from-[#101015] to-transparent z-10 transition-opacity duration-300 ${
              canScrollLeft ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Swipeable Horizontal Scroll Track with Generous Clearance */}
          <div
            ref={scrollRef}
            onScroll={checkScroll}
            onWheel={handleWheel}
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            className="flex-1 flex items-center gap-2.5 sm:gap-3 overflow-x-auto py-2 px-1 no-scrollbar scroll-smooth"
          >
            {categories.map((cat) => {
              const isSelected = selectedCategory === cat;
              const IconComp = getCategoryIcon(cat);
              const displayLabel = getCategoryDisplayLabel(cat);

              return (
                <motion.button
                  key={cat}
                  whileHover={{ y: -1.5 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectCategory(cat)}
                  className={`group relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-sm sm:text-base font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] text-white font-semibold shadow-[0_4px_20px_rgba(255,46,147,0.45)] dark:shadow-[0_0_24px_rgba(255,46,147,0.6)]'
                      : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#222222] dark:text-zinc-200 hover:bg-[#FF2E93]/10 dark:hover:bg-[#FF2E93]/15 hover:text-[#FF2E93] dark:hover:text-[#FF2E93]'
                  }`}
                >
                  {/* Category Icon */}
                  <IconComp
                    className={`w-4 h-4 sm:w-4.5 sm:h-4.5 shrink-0 transition-colors ${
                      isSelected
                        ? 'text-white'
                        : 'text-[#666666] dark:text-zinc-400 group-hover:text-[#FF2E93]'
                    }`}
                  />

                  {/* Active Top Reflection Accent */}
                  {isSelected && (
                    <span className="absolute inset-x-3 top-0.5 h-[1px] bg-white/40 rounded-full" />
                  )}

                  <span>{displayLabel}</span>
                </motion.button>
              );
            })}
          </div>

          {/* Right Edge Fade Mask */}
          <div
            className={`pointer-events-none absolute right-14 top-0 bottom-0 w-10 bg-gradient-to-l from-white/90 dark:from-[#101015] to-transparent z-10 transition-opacity duration-300 ${
              canScrollRight ? 'opacity-100' : 'opacity-0'
            }`}
          />

          {/* Compact Right Navigation Arrows (Only when overflow exists) */}
          {(canScrollLeft || canScrollRight) && (
            <div className="hidden sm:flex items-center gap-1 pl-2 pr-1 shrink-0 z-20">
              <button
                onClick={() => scroll('left')}
                disabled={!canScrollLeft}
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                  canScrollLeft
                    ? 'text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:bg-[#FF2E93]/15 cursor-pointer active:scale-95'
                    : 'text-[#D9D9D9] dark:text-zinc-700 opacity-25 cursor-not-allowed pointer-events-none'
                }`}
                aria-label="Scroll categories left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                disabled={!canScrollRight}
                className={`w-8 h-8 rounded-xl flex items-center justify-center transition-all ${
                  canScrollRight
                    ? 'text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:bg-[#FF2E93]/15 cursor-pointer active:scale-95'
                    : 'text-[#D9D9D9] dark:text-zinc-700 opacity-25 cursor-not-allowed pointer-events-none'
                }`}
                aria-label="Scroll categories right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>

        {/* ========================================================= */}
        {/* TIER 2: ENLARGED STREAMLINED FILTER & SORT CONTROLS */}
        {/* ========================================================= */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3 sm:gap-4 pt-1">
          
          {/* Left Side: Enlarged Borderless Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] dark:text-zinc-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={collectionPlaceholder}
              className="w-full pl-10 pr-9 py-2.5 sm:py-3 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] text-[#222222] dark:text-white placeholder-[#666666] dark:placeholder-zinc-500 border-none text-sm focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:bg-white dark:focus:bg-white/[0.09] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] transition-colors cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Right Side Controls (Enlarged & Borderless) */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-2.5 sm:gap-3.5 w-full lg:w-auto">
            
            {/* Minimalist Toggle Pills: In Stock & Special Offers */}
            <div className="flex items-center gap-2">
              {/* In Stock Toggle */}
              <button
                type="button"
                onClick={() => onToggleInStock(!onlyInStock)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-sm font-medium transition-all cursor-pointer border-none ${
                  onlyInStock
                    ? 'bg-[#FF2E93] text-white font-semibold shadow-[0_2px_14px_rgba(255,46,147,0.45)]'
                    : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${onlyInStock ? 'bg-white animate-pulse' : 'bg-zinc-400 dark:bg-zinc-500'}`} />
                <span>In Stock</span>
              </button>

              {/* Special Offers Toggle */}
              <button
                type="button"
                onClick={() => onToggleDiscounted(!onlyDiscounted)}
                className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 sm:py-3 rounded-2xl text-sm font-medium transition-all cursor-pointer border-none ${
                  onlyDiscounted
                    ? 'bg-[#FF2E93] text-white font-semibold shadow-[0_2px_14px_rgba(255,46,147,0.45)]'
                    : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${onlyDiscounted ? 'bg-white animate-pulse' : 'bg-zinc-400 dark:bg-zinc-500'}`} />
                <span>Special Offers</span>
              </button>
            </div>

            {/* Enlarged Price Range Slider */}
            <div className="flex items-center gap-2.5 px-3.5 py-2.5 sm:py-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04]">
              <span className="text-[#666666] dark:text-zinc-300 text-sm whitespace-nowrap">
                Max: <strong className="text-[#222222] dark:text-white font-semibold">LKR {maxPrice.toLocaleString()}</strong>
              </span>
              <input
                type="range"
                min={5000}
                max={defaultMaxPrice}
                step={1000}
                value={maxPrice}
                onChange={(e) => onMaxPriceChange(Number(e.target.value))}
                className="w-20 sm:w-28 h-1.5 bg-black/10 dark:bg-zinc-700 rounded-lg appearance-none cursor-pointer accent-[#FF2E93]"
              />
            </div>

            {/* Luxury Custom Sort Dropdown (Theme-Matched) */}
            <div className="relative" ref={sortDropdownRef}>
              <button
                type="button"
                onClick={() => setIsSortOpen(!isSortOpen)}
                className={`flex items-center gap-2.5 bg-black/[0.04] dark:bg-white/[0.06] hover:bg-[#FF2E93]/10 dark:hover:bg-[#FF2E93]/15 text-[#222222] dark:text-zinc-200 rounded-2xl text-sm py-2.5 sm:py-3 px-4 font-medium transition-all cursor-pointer border-none ${
                  isSortOpen ? 'ring-2 ring-[#FF2E93]/50 bg-white dark:bg-white/[0.09] shadow-[0_0_15px_rgba(255,46,147,0.25)]' : ''
                }`}
                aria-expanded={isSortOpen}
                aria-haspopup="listbox"
              >
                <ArrowUpDown className="w-4 h-4 text-[#FF2E93] shrink-0" />
                <span>{SORT_OPTIONS.find((o) => o.value === sortBy)?.label || 'Featured First'}</span>
                <ChevronDown className={`w-4 h-4 text-[#666666] dark:text-zinc-400 transition-transform duration-200 ${isSortOpen ? 'rotate-180 text-[#FF2E93]' : ''}`} />
              </button>

              <AnimatePresence>
                {isSortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute right-0 top-full mt-2 w-52 sm:w-56 z-50 rounded-2xl bg-white/95 dark:bg-[#121217]/95 backdrop-blur-2xl border border-[#D9D9D9] dark:border-white/10 shadow-xl dark:shadow-[0_15px_40px_rgba(0,0,0,0.7)] p-1.5 space-y-1 overflow-hidden"
                    role="listbox"
                  >
                    {SORT_OPTIONS.map((option) => {
                      const isSelected = sortBy === option.value;
                      return (
                        <button
                          key={option.value}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            onSortChange(option.value);
                            setIsSortOpen(false);
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm transition-all cursor-pointer text-left border-none ${
                            isSelected
                              ? 'bg-[#FF2E93]/15 text-[#FF2E93] font-semibold'
                              : 'text-[#222222] dark:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.08] hover:text-[#FF2E93] dark:hover:text-[#FF2E93]'
                          }`}
                        >
                          <span>{option.label}</span>
                          {isSelected && <Check className="w-4 h-4 text-[#FF2E93] shrink-0 stroke-[2.5]" />}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dynamic Reset Action */}
            {hasActiveFilters && (
              <button
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FF2E93] hover:underline transition-all cursor-pointer shrink-0 pl-1 active:scale-95"
                title="Reset all filters"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}

          </div>

        </div>

      </div>

    </div>
  );
};
