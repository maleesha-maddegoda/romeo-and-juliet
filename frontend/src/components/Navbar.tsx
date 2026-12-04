import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Heart,
  ShoppingBag,
  Sun,
  Moon,
  Sparkles,
  ArrowRight,
  User,
  LayoutDashboard,
  LogOut,
  Package,
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSearch }) => {
  const { theme, toggleTheme } = useTheme();
  const { totalItems, setIsCartOpen } = useCart();
  const { wishlistCount } = useWishlist();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountDropdownOpen, setAccountDropdownOpen] = useState(false);
  const accountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus when route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setAccountDropdownOpen(false);
  }, [location.pathname]);

  // Click outside to close account dropdown
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isAuthDarkBackdrop = (location.pathname === '/auth' || location.pathname === '/login') && !isScrolled;
  const useLightText = theme === 'dark' || isAuthDarkBackdrop;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'For Your Romeo', path: '/for-your-romeo' },
    { name: 'For Your Juliet', path: '/for-your-juliet' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? theme === 'dark'
              ? 'bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.5)] py-3 sm:py-3.5'
              : 'bg-white/85 backdrop-blur-md border-b border-[#D9D9D9] shadow-[0_4px_20px_rgba(0,0,0,0.04)] py-3 sm:py-3.5'
            : 'bg-transparent py-4 sm:py-5 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* 1. Left Column: Brand Logo */}
          <div className="flex-1 flex justify-start items-center">
            <BrandLogo forceLightText={isAuthDarkBackdrop} />
          </div>

          {/* 2. Center Column: Dead-Center Clean Navigation Links */}
          <nav className="hidden md:flex items-center justify-center space-x-1 lg:space-x-2 shrink-0">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-3.5 py-2 text-[14px] lg:text-[15px] font-medium tracking-wide transition-colors duration-200 rounded-lg group ${
                    isActive
                      ? 'text-[#FF2E93] font-semibold'
                      : useLightText
                        ? 'text-zinc-200 hover:text-[#FF2E93]'
                        : 'text-[#222222] hover:text-[#FF2E93]'
                  }`}
                >
                  <span>{link.name}</span>

                  {/* Hot pink active glowing bottom indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      className="absolute bottom-0 left-3 right-3 h-[2px] bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF2E93] shadow-[0_0_10px_#FF2E93] rounded-full"
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-[#FF2E93] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center rounded-full shadow-[0_0_8px_#FF2E93]" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* 3. Right Column: Harmonized Utility Icons & Controls */}
          <div className="flex-1 flex items-center justify-end space-x-1.5 sm:space-x-2.5">
            {/* Search Button */}
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.92 }}
              onClick={onOpenSearch}
              className={`p-2 rounded-full transition-all duration-200 group flex items-center justify-center ${
                theme === 'dark'
                  ? 'text-zinc-300 hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                  : 'text-[#222222] hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
              }`}
              aria-label="Search products"
            >
              <Search className="w-5 h-5 stroke-[1.8] group-hover:scale-105 transition-transform" />
            </motion.button>

            {/* Wishlist Link with Live Counter Badge */}
            <motion.div whileHover={{ y: -1 }} whileTap={{ scale: 0.92 }}>
              <Link
                to="/wishlist"
                className={`p-2 rounded-full transition-all duration-200 relative group flex items-center justify-center ${
                  theme === 'dark'
                    ? 'text-zinc-300 hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                    : 'text-[#222222] hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                }`}
                aria-label="View Wishlist"
              >
                <Heart className="w-5 h-5 stroke-[1.8] group-hover:scale-105 transition-transform" />
                {wishlistCount > 0 && (
                  <motion.span
                    key={wishlistCount}
                    initial={{ scale: 0.5 }}
                    animate={{ scale: [0.8, 1.35, 1] }}
                    transition={{ duration: 0.35 }}
                    className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-[#FF2E93] text-[10px] font-bold text-white shadow-[0_0_10px_#FF2E93]"
                  >
                    {wishlistCount}
                  </motion.span>
                )}
              </Link>
            </motion.div>

            {/* Shopping Bag / Cart Drawer Button with Counter Badge */}
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => setIsCartOpen(true)}
              className={`p-2 rounded-full transition-all duration-200 relative group flex items-center justify-center ${
                theme === 'dark'
                  ? 'text-zinc-300 hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                  : 'text-[#222222] hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
              }`}
              aria-label="Open Shopping Bag"
            >
              <ShoppingBag className="w-5 h-5 stroke-[1.8] group-hover:scale-105 transition-transform" />
              {totalItems > 0 && (
                <motion.span
                  key={totalItems}
                  initial={{ scale: 0.5 }}
                  animate={{ scale: [0.8, 1.35, 1] }}
                  transition={{ duration: 0.35 }}
                  className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] px-1 items-center justify-center rounded-full bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-[10px] font-bold text-white shadow-[0_0_12px_#FF2E93]"
                >
                  {totalItems}
                </motion.span>
              )}
            </motion.button>

            {/* Sleek User / Account Icon (Next to Shopping Bag, before vertical divider) */}
            <div className="relative" ref={accountRef}>
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => {
                  if (!isAuthenticated) {
                    navigate('/auth');
                  } else {
                    setAccountDropdownOpen(!accountDropdownOpen);
                  }
                }}
                className={`p-2 rounded-full transition-all duration-200 relative group flex items-center justify-center cursor-pointer ${
                  theme === 'dark'
                    ? 'text-zinc-300 hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                    : 'text-[#222222] hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                }`}
                aria-label={isAuthenticated ? 'Account menu' : 'Sign in'}
              >
                <User className="w-5 h-5 stroke-[1.8] group-hover:scale-105 transition-transform" />
                {/* Subtle Hot Pink Active Dot when Logged In */}
                {isAuthenticated && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#FF2E93] shadow-[0_0_8px_#FF2E93] ring-2 ring-white dark:ring-[#050505]" />
                )}
              </motion.button>

              {/* Frosted Glass Dropdown for Logged In User */}
              <AnimatePresence>
                {isAuthenticated && accountDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-64 rounded-2xl bg-white/95 dark:bg-[#121217]/95 backdrop-blur-2xl border border-[#D9D9D9] dark:border-white/10 shadow-2xl p-3 z-50 text-left font-sans"
                  >
                    <div className="p-2 pb-3 border-b border-[#D9D9D9] dark:border-white/10">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-[#222222] dark:text-white truncate">
                          {user?.name}
                        </p>
                        <span
                          className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                            isAdmin
                              ? 'bg-[#FF2E93]/15 text-[#FF2E93] border border-[#FF2E93]/30'
                              : 'bg-zinc-100 dark:bg-white/10 text-[#666666] dark:text-zinc-300'
                          }`}
                        >
                          {isAdmin ? 'Admin' : 'Customer'}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#666666] dark:text-zinc-400 truncate mt-0.5">
                        {user?.email}
                      </p>
                    </div>

                    <div className="py-2 space-y-1">
                      {isAdmin ? (
                        <Link
                          to="/admin"
                          onClick={() => setAccountDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#222222] dark:text-zinc-200 hover:bg-[#FF2E93]/10 hover:text-[#FF2E93] transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-[#FF2E93]" />
                          <span>Admin Dashboard</span>
                        </Link>
                      ) : (
                        <Link
                          to="/cart"
                          onClick={() => setAccountDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#222222] dark:text-zinc-200 hover:bg-[#FF2E93]/10 hover:text-[#FF2E93] transition-colors"
                        >
                          <Package className="w-4 h-4 text-[#FF2E93]" />
                          <span>My Orders & Cart</span>
                        </Link>
                      )}

                      <Link
                        to="/wishlist"
                        onClick={() => setAccountDropdownOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#222222] dark:text-zinc-200 hover:bg-[#FF2E93]/10 hover:text-[#FF2E93] transition-colors"
                      >
                        <Heart className="w-4 h-4 text-[#FF2E93]" />
                        <span>My Wishlist ({wishlistCount})</span>
                      </Link>
                    </div>

                    <div className="pt-2 border-t border-[#D9D9D9] dark:border-white/10">
                      <button
                        onClick={() => {
                          logout();
                          setAccountDropdownOpen(false);
                          showToast('Signed out successfully.', 'info');
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Vertical Hairline Divider */}
            <div className="h-4 w-[1px] bg-[#D9D9D9] dark:bg-white/[0.14] my-auto mx-1 shrink-0" />

            {/* Harmonized Theme Toggle: Crisp White (Dark) / Charcoal (Light) shifting to Hot Pink on Hover */}
            <motion.button
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.92 }}
              onClick={toggleTheme}
              className={`p-2 rounded-full transition-colors duration-200 group flex items-center justify-center cursor-pointer ${
                useLightText
                  ? 'text-white hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
                  : 'text-[#222222] hover:text-[#FF2E93] hover:bg-[#FF2E93]/10'
              }`}
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'dark' ? (
                  <motion.div
                    key="sun"
                    initial={{ rotate: -45, scale: 0.85, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: 45, scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <Sun className="w-5 h-5 stroke-[1.8] text-current group-hover:text-[#FF2E93] transition-colors" />
                  </motion.div>
                ) : (
                  <motion.div
                    key="moon"
                    initial={{ rotate: 45, scale: 0.85, opacity: 0 }}
                    animate={{ rotate: 0, scale: 1, opacity: 1 }}
                    exit={{ rotate: -45, scale: 0.85, opacity: 0 }}
                    transition={{ duration: 0.14 }}
                  >
                    <Moon className="w-5 h-5 stroke-[1.8] text-current group-hover:text-[#FF2E93] transition-colors" />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile Hamburger to X Transformation */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-lg md:hidden hover:text-[#FF2E93] relative w-9 h-9 flex items-center justify-center transition-colors ${
                useLightText ? 'text-white' : 'text-[#222222]'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              <div className="w-5 h-4 flex flex-col justify-between relative">
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 transform ${
                    mobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-opacity duration-200 ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`w-full h-0.5 bg-current rounded-full transition-all duration-300 transform ${
                    mobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                  }`}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-in Drawer Menu with Framer Motion */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 md:hidden flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 280 }}
              className="relative w-4/5 max-w-sm h-full bg-white dark:bg-[#0d0d10] text-[#222222] dark:text-white p-6 shadow-2xl flex flex-col justify-between border-l border-[#D9D9D9] dark:border-[#FF2E93]/20 z-10 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[#D9D9D9] dark:border-zinc-800">
                  <BrandLogo onClick={() => setMobileMenuOpen(false)} />
                  <button
                    onClick={() => setMobileMenuOpen(false)}
                    className="p-2 text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white"
                    aria-label="Close menu"
                  >
                    <span className="text-xl">✕</span>
                  </button>
                </div>

                <div className="py-6 space-y-2">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 25 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * idx, duration: 0.25 }}
                    >
                      <Link
                        to={link.path}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`block px-4 py-3 text-base rounded-xl font-medium transition-colors ${
                          location.pathname === link.path
                            ? 'bg-[#FF2E93]/10 text-[#FF2E93] border border-[#FF2E93]/30 font-semibold'
                            : 'text-[#222222] dark:text-zinc-300 hover:text-[#FF2E93] dark:hover:text-white hover:bg-zinc-50 dark:hover:bg-zinc-800/60'
                        }`}
                      >
                        {link.name}
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Mobile Quick Destination Buttons */}
                <div className="pt-4 space-y-3">
                  {isAuthenticated ? (
                    <div className="p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#222222] dark:text-white truncate">
                          {user?.name}
                        </span>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-[#FF2E93]/15 text-[#FF2E93]">
                          {user?.role}
                        </span>
                      </div>
                      {isAdmin && (
                        <Link
                          to="/admin"
                          onClick={() => setMobileMenuOpen(false)}
                          className="block text-center py-2 px-3 rounded-xl text-xs font-semibold bg-[#FF2E93] text-white shadow-sm"
                        >
                          Admin Dashboard
                        </Link>
                      )}
                      <button
                        onClick={() => {
                          logout();
                          setMobileMenuOpen(false);
                          showToast('Signed out successfully.', 'info');
                        }}
                        className="w-full text-center py-2 px-3 rounded-xl text-xs font-semibold text-rose-500 hover:bg-rose-500/10"
                      >
                        Sign Out
                      </button>
                    </div>
                  ) : (
                    <Link
                      to="/auth"
                      onClick={() => setMobileMenuOpen(false)}
                      className="block w-full text-center py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#FF2E93]/10 text-[#FF2E93] border border-[#FF2E93]/30 hover:bg-[#FF2E93] hover:text-white transition-colors"
                    >
                      Sign In / Register
                    </Link>
                  )}

                  <Link
                    to="/for-your-romeo"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-3 px-4 rounded-xl font-medium bg-white dark:bg-[#1a1a24] text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-[#FF2E93]/40 shadow-sm active:scale-95 transition-transform hover:border-[#FF2E93]"
                  >
                    Explore For Romeo
                  </Link>
                  <Link
                    to="/for-your-juliet"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block w-full text-center py-3 px-4 rounded-xl font-medium bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm active:scale-95 transition-transform"
                  >
                    Explore For Juliet
                  </Link>
                </div>
              </div>

              <div className="pt-6 border-t border-[#D9D9D9] dark:border-zinc-800 text-xs text-[#666666] dark:text-zinc-400 space-y-2">
                <p className="flex items-center gap-1.5 text-[#FF2E93]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Love × Luxury × Neon</span>
                </p>
                <p>© 2026 Romeo & Juliet — Lovers' Gifts</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
