import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  ArrowUp,
  Instagram,
  Facebook,
  MessageCircle,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-white dark:bg-[#070709] text-[#222222] dark:text-zinc-400 border-t border-[#D9D9D9] dark:border-[#FF2E93]/20 pt-16 pb-12 transition-colors">
      {/* Subtle top glowing divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-[#FF2E93] to-transparent shadow-[0_0_15px_#FF2E93]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 12-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-10 pb-12">
          {/* Brand Column (col-span-4) */}
          <div className="col-span-1 sm:col-span-2 md:col-span-4 space-y-4">
            <BrandLogo />
            <p className="text-sm text-[#666666] dark:text-zinc-400 max-w-xs leading-relaxed">
              Romeo & Juliet is a dedicated couples' shopping destination created to make finding romantic, extraordinary gifts effortless and memorable.
            </p>
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/10 flex items-center justify-center text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] hover:border-[#FF2E93] hover:shadow-[0_0_10px_rgba(255,46,147,0.3)] transition-all duration-200"
                aria-label="Instagram profile"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/10 flex items-center justify-center text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] hover:border-[#FF2E93] hover:shadow-[0_0_10px_rgba(255,46,147,0.3)] transition-all duration-200"
                aria-label="Facebook profile"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/94771234567"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 h-9 rounded-full bg-[#FF2E93]/10 dark:bg-[#FF2E93]/15 border border-[#FF2E93]/40 flex items-center space-x-2 text-xs font-medium text-[#FF2E93] hover:bg-[#FF2E93] hover:text-white hover:border-[#FF2E93] hover:shadow-[0_0_14px_rgba(255,46,147,0.4)] transition-all duration-200"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Concierge Chat</span>
              </a>
            </div>
          </div>

          {/* Column 1 — EXPLORE (col-span-2) */}
          <div className="col-span-1 md:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#222222] dark:text-white font-sans">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/for-your-romeo"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  For Your Romeo
                </Link>
              </li>
              <li>
                <Link
                  to="/for-your-juliet"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  For Your Juliet
                </Link>
              </li>
              <li>
                <Link
                  to="/for-your-romeo?filter=featured"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Featured Collections
                </Link>
              </li>
              <li>
                <Link
                  to="/for-your-juliet?filter=new"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  New Arrivals
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2 — CUSTOMER SUPPORT (col-span-3) */}
          <div className="col-span-1 md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#222222] dark:text-white font-sans">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/contact"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact#faqs"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Delivery Information
                </Link>
              </li>
              <li>
                <Link
                  to="/contact#faqs"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Return & Exchange Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/contact#faqs"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Gift Wrapping Options
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3 — LEGAL & ATELIER (col-span-3) */}
          <div className="col-span-1 md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#222222] dark:text-white font-sans">
              Legal & Atelier
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/privacy-policy"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/wishlist"
                  className="inline-block text-[#666666] dark:text-white/70 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:translate-x-0.5 transition-all duration-200"
                >
                  My Wishlist
                </Link>
              </li>
            </ul>

            {/* Compact 2-line Atelier Note */}
            <div className="pt-3 border-t border-[#D9D9D9] dark:border-white/[0.08] mt-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#222222] dark:text-zinc-300">
                Colombo Atelier
              </p>
              <p className="text-xs text-[#666666] dark:text-zinc-400 mt-0.5 leading-relaxed">
                Ward Place, Colombo 07<br />
                Mon–Sun, 9:00 AM – 9:00 PM
              </p>
            </div>
          </div>
        </div>

        {/* 4. Upgraded Bottom Utility Bar */}
        <div className="pt-8 border-t border-[#D9D9D9] dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between text-xs text-[#666666] dark:text-zinc-400 gap-4">
          <p className="flex items-center gap-1.5 text-center sm:text-left">
            © 2026 Romeo & Juliet. All rights reserved. Crafted with{' '}
            <Heart className="w-3.5 h-3.5 fill-[#FF2E93] text-[#FF2E93] inline" /> for lovers worldwide.
          </p>

          <div className="flex items-center space-x-4 sm:space-x-6">
            <span className="text-[#666666] dark:text-zinc-400">Default Currency: LKR (Sri Lanka)</span>
            <div className="hidden sm:block h-3.5 w-[1px] bg-[#D9D9D9] dark:bg-white/15" />
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#D9D9D9] dark:border-white/15 bg-white dark:bg-[#121217] text-xs font-medium text-[#666666] dark:text-zinc-300 hover:text-[#FF2E93] dark:hover:text-[#FF2E93] hover:border-[#FF2E93] dark:hover:border-[#FF2E93]/60 hover:shadow-[0_0_12px_rgba(255,46,147,0.25)] transition-all duration-200 cursor-pointer"
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
