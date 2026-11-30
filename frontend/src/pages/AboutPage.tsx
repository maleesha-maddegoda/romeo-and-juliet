import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  Sparkles,
  Gift,
  ShieldCheck,
  ArrowRight,
  PenTool,
  Truck,
  Compass,
  PackageCheck,
  Award,
  Clock,
  HeartHandshake,
} from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-28 text-[#222222] dark:text-white overflow-hidden transition-colors">
      
      {/* ========================================================= */}
      {/* 1. ELEVATED EDITORIAL HERO SECTION */}
      {/* ========================================================= */}
      <section className="relative pt-12 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Ambient hot pink radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-[#FF2E93]/10 dark:bg-[#FF1493]/15 rounded-full blur-[130px] pointer-events-none -z-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          {/* Concept Badge */}
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white dark:bg-[#14060f]/90 border border-[#FF2E93]/35 shadow-sm dark:shadow-neon-pink-sm mb-6 backdrop-blur-md">
            <Heart className="w-3.5 h-3.5 fill-[#FF2E93] text-[#FF2E93]" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
              The Romeo & Juliet Concept
            </span>
          </div>

          {/* Main Serif Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight leading-[1.15] text-[#222222] dark:text-white">
            Two Collections.{' '}
            <span className="bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] bg-clip-text text-transparent block sm:inline">
              One Beautiful Story.
            </span>
          </h1>

          {/* Subheadline with generous whitespace */}
          <p className="text-base sm:text-lg text-[#666666] dark:text-zinc-300 mt-6 leading-relaxed font-light max-w-2xl mx-auto">
            Romeo & Juliet was founded on a simple truth: giving a gift to the person who holds your heart should never feel ordinary. We curated two dedicated worlds so your surprise feels truly made for them.
          </p>
        </motion.div>

        {/* Wide Editorial Hero Visual: Split Diptych Luxury Still-Life */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-12 sm:mt-16 rounded-3xl overflow-hidden border border-[#D9D9D9] dark:border-white/10 shadow-xl bg-[#FAFAFC] dark:bg-zinc-950"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 relative group">
            {/* Left Diptych: For Romeo (Moody Horology & Leather) */}
            <div className="relative h-72 sm:h-96 lg:h-[440px] overflow-hidden border-b md:border-b-0 md:border-r border-[#D9D9D9] dark:border-white/10">
              <img
                src="/images/romeo/watches/astral-chronograph-product.jpg"
                alt="For Your Romeo - Masculine Horology & Leather"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-8 text-left">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF2E93] mb-1">
                  Collection 01
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  For Your Romeo
                </h3>
                <p className="text-xs text-zinc-300 mt-1 max-w-xs font-light">
                  Mechanical horology, vegetable-tanned hides, heavy cottons, and refined masculine essentials.
                </p>
              </div>
            </div>

            {/* Right Diptych: For Juliet (Rose Gold Jewelry & Silks) */}
            <div className="relative h-72 sm:h-96 lg:h-[440px] overflow-hidden">
              <img
                src="/images/juliet/jewelry/astoria-rose-gold-necklace-product.jpg"
                alt="For Your Juliet - Fine Jewelry & Silk"
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#14060f]/90 via-black/40 to-transparent flex flex-col justify-end p-6 sm:p-8 text-left">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF2E93] mb-1">
                  Collection 02
                </span>
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-white">
                  For Your Juliet
                </h3>
                <p className="text-xs text-pink-100 mt-1 max-w-xs font-light">
                  Fine 18k rose gold, iridescent pearls, pure mulberry silk, and everlasting romantic gestures.
                </p>
              </div>
            </div>

            {/* Central Embellished Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 hidden md:flex items-center justify-center w-14 h-14 rounded-full bg-white dark:bg-black/85 border border-[#FF2E93]/60 shadow-md backdrop-blur-md z-10">
              <span className="text-xs font-serif font-bold text-[#FF2E93] tracking-tighter">&</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================= */}
      {/* 2. BRAND HIGHLIGHTS / TRUST METRICS STRIP */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="rounded-3xl bg-white dark:bg-[#0e0e13]/90 border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm dark:shadow-xl p-6 sm:p-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-[#D9D9D9] dark:divide-white/[0.08]">
            
            {/* Pillar 1 */}
            <div className="flex items-center gap-4 lg:px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/25 flex items-center justify-center text-[#FF2E93] shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#222222] dark:text-white">
                  100% Curated
                </h4>
                <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
                  Handpicked for Him & Her
                </p>
              </div>
            </div>

            {/* Pillar 2 */}
            <div className="flex items-center gap-4 lg:px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/25 flex items-center justify-center text-[#FF2E93] shrink-0">
                <Gift className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#222222] dark:text-white">
                  Signature Wrapping
                </h4>
                <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
                  Matte Black & Pink Silk Ribbon
                </p>
              </div>
            </div>

            {/* Pillar 3 */}
            <div className="flex items-center gap-4 lg:px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/25 flex items-center justify-center text-[#FF2E93] shrink-0">
                <PenTool className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#222222] dark:text-white">
                  Personal Touch
                </h4>
                <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
                  Complimentary Handwritten Notes
                </p>
              </div>
            </div>

            {/* Pillar 4 */}
            <div className="flex items-center gap-4 lg:px-6">
              <div className="w-12 h-12 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/25 flex items-center justify-center text-[#FF2E93] shrink-0">
                <Truck className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[#222222] dark:text-white">
                  Express Delivery
                </h4>
                <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5">
                  Discreet, On-Time Surprises
                </p>
              </div>
            </div>

          </div>
        </motion.div>
      </section>

      {/* ========================================================= */}
      {/* 3. BRAND STORY SECTION ("THE GENESIS" — ASYMMETRIC SPLIT) */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Narrative Text (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 space-y-6 text-left"
          >
            <div className="inline-flex items-center gap-2">
              <span className="w-2 h-0.5 bg-[#FF2E93]" />
              <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
                The Genesis
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#222222] dark:text-white leading-tight">
              Why Separate Shopping for Romeo & Juliet?
            </h2>

            <p className="text-sm sm:text-base text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
              Couples' shopping is inherently two-sided. When you are looking for him, you want bold chronographs, full-grain Italian leather, rich amber colognes, and purposeful everyday accessories. When searching for her, you desire iridescent mother-of-pearl, hand-draped mulberry silks, timeless diamonds, and blooms that never fade.
            </p>

            <p className="text-sm sm:text-base text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
              Instead of forcing you to hunt across cluttered general retail aisles, Romeo & Juliet bifurcates into two tailored worlds. You enter with one question in mind:{' '}
              <span className="text-[#222222] dark:text-white font-medium italic">
                Are you surprising your Romeo, or celebrating your Juliet?
              </span>
            </p>

            {/* Frosted Glass Pull-Quote Card with Hot Pink Left Accent Bar */}
            <div className="p-6 rounded-2xl bg-white/95 dark:bg-white/[0.03] border-l-4 border-[#FF2E93] border-y border-r border-[#D9D9D9] dark:border-white/10 backdrop-blur-md shadow-md">
              <p className="text-sm sm:text-base font-serif italic text-[#222222] dark:text-pink-100 leading-relaxed">
                "Love does not consist in gazing at each other, but in looking outward together in the same direction."
              </p>
              <span className="block mt-2 text-xs font-semibold uppercase tracking-wider text-[#FF2E93]">
                — Antoine de Saint-Exupéry
              </span>
            </div>
          </motion.div>

          {/* Curated 2-Image Editorial Collage (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            {/* Primary Portrait Image: Couple Gift Exchange */}
            <div className="relative rounded-3xl overflow-hidden border border-[#D9D9D9] dark:border-white/10 shadow-xl aspect-[4/5] bg-[#FAFAFC] dark:bg-zinc-900">
              <img
                src="https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80"
                alt="Couple sharing a romantic luxury gift exchange"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Overlapped Detail Shot: Luxury Timepiece / Jewelry Accent */}
            <div className="absolute -bottom-6 -left-6 sm:-left-8 w-44 sm:w-56 aspect-square rounded-2xl overflow-hidden border-2 border-[#FF2E93]/60 shadow-lg z-20 hidden sm:block bg-white dark:bg-zinc-950">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=600&q=80"
                alt="Horology and fine gift detail"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex items-end p-2.5">
                <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                  Heirloom Craft
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. WHAT SETS ROMEO & JULIET APART (3-COLUMN EDITORIAL SHOWCASE) */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Section Header (Centered & Clean) */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
              The Romeo & Juliet Standard
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#222222] dark:text-white tracking-tight">
            What Sets Romeo & Juliet Apart
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-3 font-light leading-relaxed">
            Every detail is thoughtfully curated to turn gifting into an unforgettable romantic ritual.
          </p>
        </div>

        {/* Well-Organized 3-Column Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          
          {/* Card 1 — Signature Unboxing */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="group rounded-3xl overflow-hidden border border-[#D9D9D9] dark:border-white/[0.08] hover:border-[#FF2E93] dark:hover:border-[#FF2E93]/45 hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(255,46,147,0.2)] hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-[#121216] dark:bg-opacity-95 backdrop-blur-md flex flex-col h-full"
          >
            {/* Top Image Container with aspect-[4/3] */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#FAFAFC] dark:bg-[#121216]">
              <img
                src="https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=800&q=80"
                alt="The Romance Unboxing - Signature matte black box with pink silk ribbon"
                className="w-full h-full object-cover dark:brightness-90 group-hover:scale-105 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent dark:from-[#121216] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Bottom Content Container */}
            <div className="p-7 flex-1 flex flex-col justify-between text-left space-y-3">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF2E93] block">
                  01 • PRESENTATION
                </span>
                <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white">
                  The Romance Unboxing
                </h3>
                <p className="text-sm text-[#666666] dark:text-zinc-300 font-light leading-relaxed">
                  Every order arrives encased in our signature matte-black presentation box, finished with a luminous pink silk ribbon and wax seal.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 2 — Heirloom Quality */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="group rounded-3xl overflow-hidden border border-[#D9D9D9] dark:border-white/[0.08] hover:border-[#FF2E93] dark:hover:border-[#FF2E93]/45 hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(255,46,147,0.2)] hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-[#121216] dark:bg-opacity-95 backdrop-blur-md flex flex-col h-full"
          >
            {/* Top Image Container with aspect-[4/3] */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#FAFAFC] dark:bg-[#121216]">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80"
                alt="Uncompromising Quality - Fine craftsmanship and luxury gifting"
                className="w-full h-full object-cover dark:brightness-90 group-hover:scale-105 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent dark:from-[#121216] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Bottom Content Container */}
            <div className="p-7 flex-1 flex flex-col justify-between text-left space-y-3">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF2E93] block">
                  02 • CRAFTSMANSHIP
                </span>
                <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white">
                  Uncompromising Quality
                </h3>
                <p className="text-sm text-[#666666] dark:text-zinc-300 font-light leading-relaxed">
                  From full-grain Italian leather to 18k gold finishes and pure mulberry silk, every piece is hand-vetted for lasting elegance.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Card 3 — White-Glove Concierge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="group rounded-3xl overflow-hidden border border-[#D9D9D9] dark:border-white/[0.08] hover:border-[#FF2E93] dark:hover:border-[#FF2E93]/45 hover:shadow-lg dark:hover:shadow-[0_8px_30px_rgba(255,46,147,0.2)] hover:-translate-y-1 transition-all duration-300 bg-white dark:bg-[#121216] dark:bg-opacity-95 backdrop-blur-md flex flex-col h-full"
          >
            {/* Top Image Container with aspect-[4/3] */}
            <div className="relative aspect-[4/3] overflow-hidden bg-[#FAFAFC] dark:bg-[#121216]">
              <img
                src="https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=800&q=80"
                alt="Intimate Concierge Care - Hands carefully tying a silk ribbon on a luxury gift box"
                className="w-full h-full object-cover dark:brightness-90 group-hover:scale-105 transition-all duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-transparent dark:from-[#121216] via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Bottom Content Container */}
            <div className="p-7 flex-1 flex flex-col justify-between text-left space-y-3">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#FF2E93] block">
                  03 • PERSONAL CARE
                </span>
                <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white">
                  Intimate Concierge Care
                </h3>
                <p className="text-sm text-[#666666] dark:text-zinc-300 font-light leading-relaxed">
                  We hand-inscribe bespoke love notes, synchronize exact surprise delivery windows, and tailor custom requests with total discretion.
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 5. "HOW GIFTING WORKS" (SLEEK 3-STEP EDITORIAL TIMELINE) */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Clean Centered Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FF2E93] animate-pulse" />
            <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
              Effortless Romance
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#222222] dark:text-white tracking-tight">
            How Gifting Works
          </h2>
          <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-3 font-light leading-relaxed">
            From thoughtful selection to breathless unwrapping in three seamless steps.
          </p>
        </div>

        {/* --------------------------------------------------------- */}
        {/* DESKTOP: Open Horizontal Editorial Timeline */}
        {/* --------------------------------------------------------- */}
        <div className="hidden md:block relative max-w-6xl mx-auto text-center">
          {/* Uninterrupted 1px connecting gradient line aligned precisely behind the top-7 circle centers */}
          <div className="absolute top-7 left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-[#FF2E93]/40 to-transparent pointer-events-none z-0" />

          <div className="grid grid-cols-3 gap-10 relative z-10">
            
            {/* Step 01 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group flex flex-col items-center text-center"
            >
              {/* Circular Top Node */}
              <div className="relative w-14 h-14 rounded-full flex items-center justify-center bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/35 shadow-[0_0_15px_rgba(255,46,147,0.12)] dark:shadow-[0_0_18px_rgba(255,46,147,0.25)] group-hover:border-[#FF2E93] group-hover:shadow-[0_0_24px_rgba(255,46,147,0.45)] group-hover:-translate-y-1 transition-all duration-300 z-10">
                <Compass className="w-5 h-5 text-[#FF2E93]" />
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/40 text-[9px] font-bold text-[#FF2E93] shadow-sm">
                  01
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white mt-6 mb-3">
                Choose Your World
              </h3>

              {/* Concise Copy */}
              <p className="text-sm text-[#666666] dark:text-zinc-300 leading-relaxed max-w-xs mx-auto font-light">
                Explore "For Your Romeo" for fine watches, leather, and grooming, or "For Your Juliet" for silk, fine jewelry, and romantic sets.
              </p>

              {/* Bottom Micro-Detail */}
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-[#FAFAFC] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 text-[11px] font-medium text-[#666666] dark:text-zinc-400">
                Curated Collections
              </div>
            </motion.div>

            {/* Step 02 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group flex flex-col items-center text-center"
            >
              {/* Circular Top Node */}
              <div className="relative w-14 h-14 rounded-full flex items-center justify-center bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/35 shadow-[0_0_15px_rgba(255,46,147,0.12)] dark:shadow-[0_0_18px_rgba(255,46,147,0.25)] group-hover:border-[#FF2E93] group-hover:shadow-[0_0_24px_rgba(255,46,147,0.45)] group-hover:-translate-y-1 transition-all duration-300 z-10">
                <PenTool className="w-5 h-5 text-[#FF2E93]" />
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/40 text-[9px] font-bold text-[#FF2E93] shadow-sm">
                  02
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white mt-6 mb-3">
                Add Your Personal Note
              </h3>

              {/* Concise Copy */}
              <p className="text-sm text-[#666666] dark:text-zinc-300 leading-relaxed max-w-xs mx-auto font-light">
                Write your message at checkout—we hand-inscribe it on textured cotton cardstock and seal it under our signature pink silk ribbon.
              </p>

              {/* Bottom Micro-Detail */}
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-[#FAFAFC] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 text-[11px] font-medium text-[#666666] dark:text-zinc-400">
                Handwritten & Wax-Sealed
              </div>
            </motion.div>

            {/* Step 03 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group flex flex-col items-center text-center"
            >
              {/* Circular Top Node */}
              <div className="relative w-14 h-14 rounded-full flex items-center justify-center bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/35 shadow-[0_0_15px_rgba(255,46,147,0.12)] dark:shadow-[0_0_18px_rgba(255,46,147,0.25)] group-hover:border-[#FF2E93] group-hover:shadow-[0_0_24px_rgba(255,46,147,0.45)] group-hover:-translate-y-1 transition-all duration-300 z-10">
                <PackageCheck className="w-5 h-5 text-[#FF2E93]" />
                <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/40 text-[9px] font-bold text-[#FF2E93] shadow-sm">
                  03
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white mt-6 mb-3">
                Surprise Delivered
              </h3>

              {/* Concise Copy */}
              <p className="text-sm text-[#666666] dark:text-zinc-300 leading-relaxed max-w-xs mx-auto font-light">
                Shipped in a discreet, unbranded protective box with insured door-to-door tracking so the secret stays safe until unwrapping.
              </p>

              {/* Bottom Micro-Detail */}
              <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full bg-[#FAFAFC] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 text-[11px] font-medium text-[#666666] dark:text-zinc-400">
                Discreet Express Delivery
              </div>
            </motion.div>

          </div>
        </div>

        {/* --------------------------------------------------------- */}
        {/* MOBILE/TABLET: Clean Left-Aligned Vertical Timeline */}
        {/* --------------------------------------------------------- */}
        <div className="md:hidden relative pl-4 sm:pl-6 space-y-10 max-w-md mx-auto text-left">
          {/* Vertical Connecting Line down the left side */}
          <div className="absolute top-7 bottom-7 left-[27px] sm:left-[35px] w-[1px] bg-gradient-to-b from-[#FF2E93]/10 via-[#FF2E93]/40 to-[#FF2E93]/10 pointer-events-none" />

          {/* Mobile Step 01 */}
          <div className="flex items-start gap-4 sm:gap-5 relative group">
            <div className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/35 shadow-[0_0_12px_rgba(255,46,147,0.15)] relative z-10">
              <Compass className="w-5 h-5 text-[#FF2E93]" />
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/40 text-[9px] font-bold text-[#FF2E93]">
                01
              </span>
            </div>
            <div className="pt-0.5 space-y-1.5 flex-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAFAFC] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 text-[10px] font-semibold uppercase tracking-wider text-[#FF2E93]">
                Curated Collections
              </span>
              <h3 className="text-lg font-serif font-bold text-[#222222] dark:text-white">
                Choose Your World
              </h3>
              <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
                Explore "For Your Romeo" for fine watches, leather, and grooming, or "For Your Juliet" for silk, fine jewelry, and romantic sets.
              </p>
            </div>
          </div>

          {/* Mobile Step 02 */}
          <div className="flex items-start gap-4 sm:gap-5 relative group">
            <div className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/35 shadow-[0_0_12px_rgba(255,46,147,0.15)] relative z-10">
              <PenTool className="w-5 h-5 text-[#FF2E93]" />
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/40 text-[9px] font-bold text-[#FF2E93]">
                02
              </span>
            </div>
            <div className="pt-0.5 space-y-1.5 flex-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAFAFC] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 text-[10px] font-semibold uppercase tracking-wider text-[#FF2E93]">
                Handwritten & Wax-Sealed
              </span>
              <h3 className="text-lg font-serif font-bold text-[#222222] dark:text-white">
                Add Your Personal Note
              </h3>
              <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
                Write your message at checkout—we hand-inscribe it on textured cotton cardstock and seal it under our signature pink silk ribbon.
              </p>
            </div>
          </div>

          {/* Mobile Step 03 */}
          <div className="flex items-start gap-4 sm:gap-5 relative group">
            <div className="w-14 h-14 rounded-full shrink-0 flex items-center justify-center bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/35 shadow-[0_0_12px_rgba(255,46,147,0.15)] relative z-10">
              <PackageCheck className="w-5 h-5 text-[#FF2E93]" />
              <span className="absolute -bottom-1 -right-1 px-1.5 py-0.5 rounded-full bg-white dark:bg-[#121216] border border-[#D9D9D9] dark:border-[#FF2E93]/40 text-[9px] font-bold text-[#FF2E93]">
                03
              </span>
            </div>
            <div className="pt-0.5 space-y-1.5 flex-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#FAFAFC] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 text-[10px] font-semibold uppercase tracking-wider text-[#FF2E93]">
                Discreet Express Delivery
              </span>
              <h3 className="text-lg font-serif font-bold text-[#222222] dark:text-white">
                Surprise Delivered
              </h3>
              <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
                Shipped in a discreet, unbranded protective box with insured door-to-door tracking so the secret stays safe until unwrapping.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* ========================================================= */}
      {/* 6. UPGRADED FINAL CTA BANNER ("BEGIN YOUR NEXT SURPRISE") */}
      {/* ========================================================= */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-10 sm:p-16 border border-[#D9D9D9] dark:border-white/10 shadow-lg bg-white dark:bg-gradient-to-b dark:from-[#14060f]/95 dark:via-[#0e0e13]/90 dark:to-black/95"
        >
          {/* Subtle Pink Ambient Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-36 bg-[#FF2E93]/10 dark:bg-[#FF1493]/20 rounded-full blur-[90px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#FF2E93]">
              The Destination For Lovers
            </span>

            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-[#222222] dark:text-white tracking-tight">
              Begin Your Next Surprise
            </h2>

            <p className="text-sm sm:text-base text-[#666666] dark:text-zinc-300 font-light leading-relaxed">
              Whether you are commemorating an anniversary, celebrating a birthday, or creating an unexpected romantic milestone, discover the collection crafted for them.
            </p>

            {/* Dual High-Contrast Buttons */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-4">
              {/* For Romeo Button (Sleek Clean Outline) */}
              <Link
                to="/for-your-romeo"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl bg-white dark:bg-[#0f0f14]/90 text-[#222222] dark:text-white font-semibold text-xs uppercase tracking-wider border border-[#D9D9D9] dark:border-white/20 hover:border-[#FF2E93] hover:text-[#FF2E93] shadow-sm hover:shadow-[0_4px_16px_rgba(255,46,147,0.15)] transition-all duration-300 active:scale-95 group"
              >
                <span>For Your Romeo</span>
                <ArrowRight className="w-4 h-4 text-[#FF2E93] group-hover:translate-x-1 transition-transform duration-200" />
              </Link>

              {/* For Juliet Button (Luminous Hot Pink Primary) */}
              <Link
                to="/for-your-juliet"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 py-4 px-8 rounded-2xl bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white font-semibold text-xs uppercase tracking-wider shadow-[0_0_22px_rgba(255,46,147,0.4)] transition-all duration-300 active:scale-95 group"
              >
                <span>For Your Juliet</span>
                <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
};
