import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  ArrowDown,
  Sparkles,
  Heart,
  ChevronRight,
  Loader2,
  CheckCircle2,
  Calendar,
  Gift,
  Flame,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';
import { Product } from '../types';

interface HomePageProps {
  onQuickView: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

const OCCASIONS = [
  {
    title: 'Anniversaries',
    subtitle: 'Milestones & Forever Promises',
    image: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=600&q=80',
    link: '/for-your-juliet',
  },
  {
    title: 'Birthdays',
    subtitle: 'Thoughtful Curated Surprises',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=600&q=80',
    link: '/for-your-romeo',
  },
  {
    title: 'Date Night',
    subtitle: 'Silks, Timepieces & Scents',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=80',
    link: '/for-your-juliet',
  },
  {
    title: 'Bespoke Hampers',
    subtitle: 'Customized Couples Sets',
    image: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=600&q=80',
    link: '/contact',
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onQuickView, onBuyNow }) => {
  const navigate = useNavigate();
  const { products: PRODUCTS } = useProducts();
  const [featuredFilter, setFeaturedFilter] = useState<'all' | 'romeo' | 'juliet'>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [isNewsletterSubmitting, setIsNewsletterSubmitting] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const featuredProducts = PRODUCTS.filter((p) => {
    if (featuredFilter === 'all') return p.featured;
    return p.featured && p.collection === featuredFilter;
  });

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !/\S+@\S+\.\S+/.test(newsletterEmail)) {
      setNewsletterError('Please provide a valid email address');
      return;
    }
    setNewsletterError('');
    setIsNewsletterSubmitting(true);
    setTimeout(() => {
      setIsNewsletterSubmitting(false);
      setNewsletterSubscribed(true);
    }, 600);
  };

  return (
    <div className="relative min-h-screen text-[#222222] dark:text-white overflow-hidden transition-colors">
      
      {/* ========================================================= */}
      {/* 1. MINIMALISTIC EDITORIAL HERO SECTION */}
      {/* ========================================================= */}
      <section className="relative min-h-[85vh] flex items-center justify-center pt-24 sm:pt-28 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        
        {/* Clean, high-fashion background visual */}
        <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=1920&q=80"
            alt="Romantic editorial visual"
            className="w-full h-full object-cover object-center opacity-5 dark:opacity-10 filter saturate-50"
          />
          {/* Subtle soft vignette letting background floating hearts rise through cleanly */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-transparent dark:from-transparent dark:via-transparent dark:to-transparent" />
        </div>

        {/* Ambient airy hot pink glow behind headline */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#FF2E93]/10 dark:bg-[#FF1493]/15 rounded-full blur-[140px] pointer-events-none -z-10" />

        <div className="max-w-4xl mx-auto relative z-10 space-y-5 sm:space-y-6">
          
          {/* Subtle Tagline Pill */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#121217]/90 border border-[#FF2E93]/35 shadow-sm dark:shadow-neon-pink-sm backdrop-blur-md"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#FF2E93]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
              The Dedicated Shopping Destination For Couples
            </span>
          </motion.div>

          {/* Main Serif Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-4xl sm:text-6xl md:text-7xl font-serif font-bold tracking-tight text-[#222222] dark:text-white leading-[1.12] max-w-4xl mx-auto"
          >
            Two Hearts. One Place.{' '}
            <span className="bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] bg-clip-text text-transparent block sm:inline">
              Endless Ways to Surprise.
            </span>
          </motion.h1>

          {/* Concise Subheadline - Constrained to max-w-xl for clean 2-line read */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-base sm:text-lg text-[#666666] dark:text-zinc-300 max-w-xl mx-auto font-light leading-relaxed pt-1"
          >
            Thoughtfully curated luxury gifts, fine jewelry, horology, and romantic keepsakes created exclusively for two.
          </motion.p>

          {/* Single Centered Luminous Hot Pink CTA ("EXPLORE COLLECTIONS ↓") */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="pt-2 flex justify-center"
          >
            <button
              onClick={() => {
                document.getElementById('experience-selection')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white font-semibold text-xs tracking-widest uppercase shadow-[0_0_24px_rgba(255,46,147,0.45)] hover:shadow-[0_0_32px_rgba(255,46,147,0.65)] transition-all duration-300 active:scale-95 cursor-pointer group"
            >
              <span>Explore Collections</span>
              <ArrowDown className="w-4 h-4 text-white group-hover:translate-y-0.5 transition-transform" />
            </button>
          </motion.div>

          {/* Sleek, Modern, Editorial Luxury Trust Strip */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="max-w-4xl mx-auto w-full pt-8 mt-12"
          >
            {/* Ultra-thin Horizontal Gradient Hairline */}
            <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-[#D9D9D9] dark:via-white/15 to-transparent mb-8" />

            {/* 3-Column Architectural Layout with Desktop Vertical Hairline Dividers */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-[#D9D9D9] dark:divide-white/10">
              
              {/* Item 1: CURATED FOR TWO */}
              <div className="group/item flex flex-col items-center justify-center pt-4 md:pt-0 px-4 transition-colors">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Sparkles className="w-4 h-4 text-[#FF2E93] shrink-0 drop-shadow-[0_0_6px_rgba(255,46,147,0.5)] group-hover/item:brightness-125 group-hover/item:drop-shadow-[0_0_10px_rgba(255,46,147,0.8)] transition-all duration-200" />
                  <span className="text-[11px] tracking-[0.18em] font-semibold uppercase text-[#222222] dark:text-white group-hover/item:text-[#FF2E93] dark:group-hover/item:text-[#FF2E93] transition-colors duration-200 font-sans">
                    CURATED FOR TWO
                  </span>
                </div>
                <p className="text-[12px] text-[#666666] dark:text-white/55 font-light">
                  Bespoke edits for Romeo & Juliet
                </p>
              </div>

              {/* Item 2: SIGNATURE WRAPPING */}
              <div className="group/item flex flex-col items-center justify-center pt-4 md:pt-0 px-4 transition-colors">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Gift className="w-4 h-4 text-[#FF2E93] shrink-0 drop-shadow-[0_0_6px_rgba(255,46,147,0.5)] group-hover/item:brightness-125 group-hover/item:drop-shadow-[0_0_10px_rgba(255,46,147,0.8)] transition-all duration-200" />
                  <span className="text-[11px] tracking-[0.18em] font-semibold uppercase text-[#222222] dark:text-white group-hover/item:text-[#FF2E93] dark:group-hover/item:text-[#FF2E93] transition-colors duration-200 font-sans">
                    SIGNATURE WRAPPING
                  </span>
                </div>
                <p className="text-[12px] text-[#666666] dark:text-white/55 font-light">
                  Matte-black box & pink silk ribbon
                </p>
              </div>

              {/* Item 3: DISCREET DELIVERY */}
              <div className="group/item flex flex-col items-center justify-center pt-4 md:pt-0 px-4 transition-colors">
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Truck className="w-4 h-4 text-[#FF2E93] shrink-0 drop-shadow-[0_0_6px_rgba(255,46,147,0.5)] group-hover/item:brightness-125 group-hover/item:drop-shadow-[0_0_10px_rgba(255,46,147,0.8)] transition-all duration-200" />
                  <span className="text-[11px] tracking-[0.18em] font-semibold uppercase text-[#222222] dark:text-white group-hover/item:text-[#FF2E93] dark:group-hover/item:text-[#FF2E93] transition-colors duration-200 font-sans">
                    DISCREET DELIVERY
                  </span>
                </div>
                <p className="text-[12px] text-[#666666] dark:text-white/55 font-light">
                  Unbranded, on-time islandwide arrival
                </p>
              </div>

            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 2. ELEVATED SPLIT SHOWCASE ("TAILORED EXPERIENCES") */}
      {/* ========================================================= */}
      <section id="experience-selection" className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading - Formatted cleanly on one line */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
              Choose Your World
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#222222] dark:text-white tracking-tight">
            Tailored for Each Other
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-2.5 font-light">
            Select your destination to discover gifts designed exclusively for them.
          </p>
        </div>

        {/* Taller Editorial Split Panels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          
          {/* PANEL 1: FOR YOUR ROMEO */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => navigate('/for-your-romeo')}
            className="group cursor-pointer relative rounded-3xl overflow-hidden bg-white dark:bg-[#0d0d10] border border-[#D9D9D9] dark:border-white/10 hover:border-[#FF2E93] shadow-md hover:shadow-xl transition-all duration-500 h-[480px] sm:h-[540px] flex flex-col justify-end p-8 sm:p-10"
          >
            {/* Background Image with Smooth 1.03x Scale */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="/images/romeo/watches/astral-chronograph-product.jpg"
                alt="For Your Romeo - Men's Watches & Tailored Leather"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-[0.8]"
              />
              {/* Smooth bottom gradient scrim only over the photography for contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />
            </div>

            {/* Panel Content */}
            <div className="relative z-10 space-y-3 text-left">
              <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-black/60 text-zinc-200 border border-white/15 backdrop-blur-md inline-block">
                For Him
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                For Your Romeo
              </h3>
              <p className="text-xs sm:text-sm text-zinc-200 font-light max-w-md leading-relaxed">
                Automatic horology, Italian leather sets, gentlemen's grooming suites, and tailored essentials.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#FF2E93] transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 text-[#FF2E93] group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </div>
            </div>
          </motion.div>

          {/* PANEL 2: FOR YOUR JULIET */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.3 }}
            onClick={() => navigate('/for-your-juliet')}
            className="group cursor-pointer relative rounded-3xl overflow-hidden bg-white dark:bg-[#180a14] border border-[#D9D9D9] dark:border-white/10 hover:border-[#FF2E93] shadow-md hover:shadow-xl transition-all duration-500 h-[480px] sm:h-[540px] flex flex-col justify-end p-8 sm:p-10"
          >
            {/* Background Image with Smooth 1.03x Scale */}
            <div className="absolute inset-0 overflow-hidden">
              <img
                src="/images/juliet/jewelry/astoria-rose-gold-necklace-product.jpg"
                alt="For Your Juliet - Fine Jewelry & Silk"
                className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.75] group-hover:brightness-[0.85]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#15050d]/95 via-[#15050d]/50 to-transparent" />
            </div>

            {/* Panel Content */}
            <div className="relative z-10 space-y-3 text-left">
              <span className="px-3 py-1 text-[11px] font-semibold uppercase tracking-wider rounded-full bg-[#FF2E93] text-white shadow-sm backdrop-blur-md inline-block">
                For Her
              </span>
              <h3 className="text-3xl sm:text-4xl font-serif font-bold text-white">
                For Your Juliet
              </h3>
              <p className="text-xs sm:text-sm text-zinc-200 font-light max-w-md leading-relaxed">
                Fine 18k rose gold pendants, pure mulberry silk gowns, quilted leather bags, and romantic surprises.
              </p>
              <div className="pt-2">
                <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white group-hover:text-[#FF2E93] transition-colors">
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 text-[#FF2E93] group-hover:translate-x-1.5 transition-transform duration-300" />
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 3. DE-CLUTTERED, MINIMALISTIC PRODUCT GRID */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with Sleek Filter Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-[#FF2E93] mb-1">
              <Flame className="w-4 h-4" />
              <span>Curated Lovers' Selection</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222] dark:text-white tracking-tight">
              Made for Someone Special
            </h2>
          </div>

          {/* Sleek Filter Pills */}
          <div className="flex items-center bg-[#F5F5F7] dark:bg-[#101014] p-1 rounded-2xl border border-[#D9D9D9] dark:border-white/10 self-start sm:self-auto">
            <button
              onClick={() => setFeaturedFilter('all')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                featuredFilter === 'all'
                  ? 'bg-[#FF2E93] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFeaturedFilter('romeo')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                featuredFilter === 'romeo'
                  ? 'bg-white dark:bg-zinc-800 text-[#222222] dark:text-white shadow-sm border border-[#D9D9D9] dark:border-transparent'
                  : 'text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              For Romeo
            </button>
            <button
              onClick={() => setFeaturedFilter('juliet')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all cursor-pointer ${
                featuredFilter === 'juliet'
                  ? 'bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-sm'
                  : 'text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white'
              }`}
            >
              For Juliet
            </button>
          </div>
        </div>

        {/* 4-Column Minimalist Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <AnimatePresence>
            {featuredProducts.slice(0, 8).map((product) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25 }}
              >
                <ProductCard
                  product={product}
                  minimal={true}
                  onQuickView={onQuickView}
                  onBuyNow={onBuyNow}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Single Understated "Explore Full Collection →" Link */}
        <div className="text-center mt-12">
          <Link
            to={featuredFilter === 'juliet' ? '/for-your-juliet' : '/for-your-romeo'}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#222222] dark:text-zinc-300 hover:text-[#FF2E93] transition-colors border-b border-[#D9D9D9] dark:border-white/20 pb-1 hover:border-[#FF2E93] group"
          >
            <span>Explore Full Collection</span>
            <ArrowRight className="w-3.5 h-3.5 text-[#FF2E93] group-hover:translate-x-1.5 transition-transform" />
          </Link>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. MINIMALIST "SHOP BY OCCASION" STRIP */}
      {/* ========================================================= */}
      <section className="py-16 sm:py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-[#D9D9D9] dark:border-white/[0.06]">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
            Curated Gifting Moments
          </span>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white mt-1">
            Shop by Occasion
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {OCCASIONS.map((occ) => (
            <div
              key={occ.title}
              className="group relative h-64 sm:h-72 rounded-2xl overflow-hidden border border-[#D9D9D9] dark:border-white/10 shadow-md flex flex-col justify-end p-5 select-none"
            >
              <img
                src={occ.image}
                alt={occ.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-[0.75]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              
              <div className="relative z-10 text-left space-y-1">
                <h3 className="text-lg font-serif font-bold text-white transition-colors">
                  {occ.title}
                </h3>
                <p className="text-[11px] text-zinc-300 font-light">
                  {occ.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. UPGRADED EDITORIAL BRAND STORY */}
      {/* ========================================================= */}
      <section className="py-20 sm:py-28 relative z-10 border-t border-[#D9D9D9] dark:border-white/[0.06]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Image Side with Refined Editorial Presentation Box */}
            <div className="lg:col-span-5 relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden border border-[#D9D9D9] dark:border-white/10 shadow-xl relative group bg-[#FAFAFC] dark:bg-zinc-900">
                <img
                  src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1200&q=80"
                  alt="Romeo and Juliet signature luxury gift box with pink silk ribbon"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-black/50 via-transparent to-transparent" />
              </div>

              {/* Floating Romantic Quote Badge - Frosted Glass */}
              <div className="absolute -bottom-5 -right-3 sm:right-6 p-4 rounded-2xl bg-white/95 dark:bg-[#0e0e13]/95 border border-[#FF2E93]/40 shadow-lg backdrop-blur-md max-w-xs text-left">
                <p className="text-xs font-serif italic text-[#222222] dark:text-zinc-200">
                  "Whatever our souls are made of, his and mine are the same."
                </p>
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#FF2E93] block mt-1">
                  — Curated with Devotion
                </span>
              </div>
            </div>

            {/* Story Text Side (7 cols) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2">
                <span className="w-2 h-0.5 bg-[#FF2E93]" />
                <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
                  Our Philosophy
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-[#222222] dark:text-white leading-tight">
                Because Every Love Story Deserves Something Special.
              </h2>

              <p className="text-sm sm:text-base text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
                Gifting your partner shouldn't mean scrolling through endless generic catalogs.
                At <strong>Romeo & Juliet</strong>, we imagined a sanctuary devoted entirely to
                couples—where shopping for him and shopping for her are treated with equal passion,
                elevated craftsmanship, and intimate detail.
              </p>

              <p className="text-sm sm:text-base text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
                Whether celebrating your first milestone anniversary, an impromptu romantic Tuesday,
                or planning a lifetime proposal, every piece arrives wrapped in our signature matte
                black packaging with hot-pink silk ribbons and an embossed wax-sealed card for your
                personal words.
              </p>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#FF2E93] hover:text-[#FF4FA3] group transition-colors"
                >
                  <span className="border-b border-[#FF2E93]/40 pb-0.5 group-hover:border-[#FF2E93]">
                    Read Our Story
                  </span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. REFINED NEWSLETTER SECTION */}
      {/* ========================================================= */}
      <section className="py-20 sm:py-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-3xl bg-white dark:bg-gradient-to-r dark:from-[#14060f]/90 dark:via-[#101014]/90 dark:to-[#14060f]/90 border border-[#D9D9D9] dark:border-white/10 shadow-lg relative overflow-hidden text-center backdrop-blur-xl">
          
          {/* Subtle Pink Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-32 bg-[#FF2E93]/10 dark:bg-[#FF1493]/15 rounded-full blur-[80px] pointer-events-none" />

          <div className="relative z-10 max-w-xl mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/35 flex items-center justify-center text-[#FF2E93] mx-auto shadow-sm">
              <Heart className="w-6 h-6 fill-[#FF2E93]" />
            </div>

            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222] dark:text-white">
              Stay Close to the Love.
            </h2>
            <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-300 font-light">
              Receive private updates on new arrivals, secret couple collections, and romantic gifting guides.
            </p>

            {newsletterSubscribed ? (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs sm:text-sm flex items-center justify-center gap-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>You're on the Romeo & Juliet VIP list. Welcome to our circle of lovers.</span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-2">
                <div className="flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your private email..."
                    className="flex-1 px-4 py-3 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] text-[#222222] dark:text-white placeholder-[#666666] dark:placeholder-zinc-500 border border-[#D9D9D9] dark:border-white/10 focus:border-[#FF2E93] focus:outline-none text-xs"
                  />
                  <button
                    type="submit"
                    disabled={isNewsletterSubmitting}
                    className="py-3 px-6 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white shadow-sm hover:shadow-md transition-all shrink-0 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isNewsletterSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Joining...</span>
                      </>
                    ) : (
                      <span>Subscribe</span>
                    )}
                  </button>
                </div>
                {newsletterError && (
                  <p className="text-xs text-rose-500">{newsletterError}</p>
                )}
                <p className="text-[11px] text-[#666666] dark:text-zinc-500 font-light">
                  Discreet communication. No spam, ever.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

    </div>
  );
};
