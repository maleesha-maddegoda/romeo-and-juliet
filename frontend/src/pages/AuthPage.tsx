import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  ArrowRight,
  Loader2,
  Sparkles,
  Check,
  Shield,
  Heart,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawRedirect = searchParams.get('redirect');
  const redirectPath = rawRedirect && rawRedirect !== '/auth' && rawRedirect !== '/login' ? rawRedirect : '/';
  const { login, signup } = useAuth();
  const { showToast } = useToast();

  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Sign In state
  const [signInEmail, setSignInEmail] = useState('');
  const [signInPassword, setSignInPassword] = useState('');

  // Sign Up state
  const [signUpName, setSignUpName] = useState('');
  const [signUpEmail, setSignUpEmail] = useState('');
  const [signUpPassword, setSignUpPassword] = useState('');
  const [signUpConfirmPassword, setSignUpConfirmPassword] = useState('');

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!signInEmail || !signInPassword) {
      setErrorMessage('Please fill in both email and password.');
      return;
    }

    setIsLoading(true);
    const result = await login(signInEmail, signInPassword);
    setIsLoading(false);

    if (result.success) {
      showToast('Welcome back to Romeo & Juliet!', 'success');
      navigate(redirectPath);
    } else {
      setErrorMessage(result.error || 'Invalid email or password.');
    }
  };

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!signUpName || !signUpEmail || !signUpPassword) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    if (signUpPassword.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    if (signUpPassword !== signUpConfirmPassword) {
      setErrorMessage('Passwords do not match.');
      return;
    }

    setIsLoading(true);
    const result = await signup(signUpName, signUpEmail, signUpPassword);
    setIsLoading(false);

    if (result.success) {
      showToast('Account created successfully! Welcome to Romeo & Juliet.', 'success');
      navigate(redirectPath);
    } else {
      setErrorMessage(result.error || 'Failed to create account.');
    }
  };

  return (
    <div className="min-h-screen pt-28 pb-16 flex items-center justify-center px-4 sm:px-6 lg:px-8 relative z-10 transition-colors">
      {/* Ambient background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#FF2E93]/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-[#FF4FA3]/10 rounded-full blur-[180px] pointer-events-none -z-10" />

      {/* Main Dual Card Container */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
      >
        {/* ================================================================= */}
        {/* LEFT PANEL: LUXURY EDITORIAL STORYTELLING CARD */}
        {/* ================================================================= */}
        <div className="lg:col-span-6 relative rounded-[32px] overflow-hidden min-h-[460px] lg:min-h-[640px] flex flex-col justify-between p-8 sm:p-10 border border-white/10 dark:border-white/15 shadow-[0_20px_60px_rgba(0,0,0,0.6)] group">
          {/* Background Image with Dark Romantic Vignette */}
          <div
            className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-700 ease-out group-hover:scale-105"
            style={{
              backgroundImage: `url('/images/auth-couple.jpg')`,
            }}
          />
          {/* Multi-layered dark moody gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/35 pointer-events-none" />
          <div className="absolute inset-0 bg-radial-gradient from-transparent via-black/40 to-black/80 pointer-events-none" />

          {/* Top Badge */}
          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/15 text-[10px] font-semibold tracking-widest uppercase text-white/90 shadow-sm">
              <Sparkles className="w-3 h-3 text-[#FF2E93]" />
              <span>The Romance Atelier</span>
            </span>
          </div>

          {/* Center-to-Bottom Editorial Copy */}
          <div className="relative z-10 mt-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12] mb-4 drop-shadow-md">
              Begin Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-[#FF85C0]">
                Beautiful Story.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed mb-6 max-w-md drop-shadow">
              Where unforgettable gifts find timeless expression. Discover artisanal treasures curated with passion for him & for her.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs text-white/80 font-medium bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <Heart className="w-3 h-3 text-[#FF2E93] fill-[#FF2E93]" />
                Velvet Box &amp; Wax Seal
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-white/80 font-medium bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/10">
                <Check className="w-3 h-3 text-emerald-400" />
                Islandwide Express Delivery
              </span>
            </div>
          </div>

          {/* Soft inner neon pink perimeter glow */}
          <div className="absolute inset-0 rounded-[32px] border border-[#FF2E93]/20 pointer-events-none shadow-[inset_0_0_24px_rgba(255,46,147,0.12)]" />
        </div>

        {/* ================================================================= */}
        {/* RIGHT PANEL: FROSTED GLASS AUTHENTICATION CARD */}
        {/* ================================================================= */}
        <div className="lg:col-span-6 relative rounded-[32px] backdrop-blur-3xl bg-white/80 dark:bg-[#101015]/80 border border-[#D9D9D9] dark:border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.65)] p-6 sm:p-10 flex flex-col justify-center overflow-hidden">
          {/* Subtle top pink glowing accent line */}
          <div className="absolute top-0 inset-x-12 h-[2px] bg-gradient-to-r from-transparent via-[#FF2E93] to-transparent shadow-[0_0_16px_#FF2E93]" />

          {/* Brand Logo Header */}
          <div className="flex flex-col items-center text-center mb-6">
            <BrandLogo />
            <p className="text-xs text-[#666666] dark:text-zinc-400 mt-2 font-light">
              Luxury Gifting Atelier for Lovers
            </p>
          </div>

          {/* Segmented Pill Tab Switcher */}
          <div className="grid grid-cols-2 p-1 rounded-2xl bg-black/[0.04] dark:bg-white/[0.06] mb-6 border border-[#D9D9D9]/60 dark:border-white/10 relative">
            <button
              type="button"
              onClick={() => {
                setMode('signin');
                setErrorMessage('');
              }}
              className={`relative py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-200 cursor-pointer z-10 flex items-center justify-center ${
                mode === 'signin'
                  ? 'text-white'
                  : 'text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white'
              }`}
            >
              {mode === 'signin' && (
                <motion.div
                  layoutId="activeAuthTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] shadow-[0_0_15px_rgba(255,46,147,0.4)]"
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">Sign In</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setMode('signup');
                setErrorMessage('');
              }}
              className={`relative py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-200 cursor-pointer z-10 flex items-center justify-center ${
                mode === 'signup'
                  ? 'text-white'
                  : 'text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white'
              }`}
            >
              {mode === 'signup' && (
                <motion.div
                  layoutId="activeAuthTab"
                  className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] shadow-[0_0_15px_rgba(255,46,147,0.4)]"
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.5 }}
                />
              )}
              <span className="relative z-10">Create Account</span>
            </button>
          </div>

          {/* Error Message Alert */}
          {errorMessage && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3 mb-5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs font-medium text-center"
            >
              {errorMessage}
            </motion.div>
          )}

          {/* ==================== SIGN IN FORM ==================== */}
          {mode === 'signin' && (
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type="email"
                    value={signInEmail}
                    onChange={(e) => setSignInEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/[0.02] dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-sm text-[#222222] dark:text-white placeholder-[#888888] dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:border-[#FF2E93] shadow-sm transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signInPassword}
                    onChange={(e) => setSignInPassword(e.target.value)}
                    placeholder="••••••••••••"
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-black/[0.02] dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-sm text-[#222222] dark:text-white placeholder-[#888888] dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:border-[#FF2E93] shadow-sm transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888888] dark:text-zinc-400 hover:text-[#FF2E93] transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Remember me & Forgot password */}
              <div className="flex items-center justify-between text-xs pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none text-[#666666] dark:text-zinc-400">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-[#D9D9D9] dark:border-zinc-700 text-[#FF2E93] focus:ring-[#FF2E93]/30 accent-[#FF2E93]"
                  />
                  <span>Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => showToast('Password reset instructions sent to your email.', 'info')}
                  className="text-xs text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              {/* Glowing CTA Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-4 py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-widest bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white shadow-[0_0_24px_rgba(255,46,147,0.5)] hover:shadow-[0_0_35px_rgba(255,46,147,0.75)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Signing in...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* ==================== SIGN UP FORM ==================== */}
          {mode === 'signup' && (
            <form onSubmit={handleSignUp} className="space-y-3.5">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                  Full Name
                </label>
                <div className="relative">
                  <UserIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type="text"
                    value={signUpName}
                    onChange={(e) => setSignUpName(e.target.value)}
                    placeholder="Your Full Name"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/[0.02] dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-sm text-[#222222] dark:text-white placeholder-[#888888] dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:border-[#FF2E93] shadow-sm transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type="email"
                    value={signUpEmail}
                    onChange={(e) => setSignUpEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/[0.02] dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-sm text-[#222222] dark:text-white placeholder-[#888888] dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:border-[#FF2E93] shadow-sm transition-all"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                  Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signUpPassword}
                    onChange={(e) => setSignUpPassword(e.target.value)}
                    placeholder="At least 6 characters"
                    className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-black/[0.02] dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-sm text-[#222222] dark:text-white placeholder-[#888888] dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:border-[#FF2E93] shadow-sm transition-all"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#888888] dark:text-zinc-400 hover:text-[#FF2E93] transition-colors p-1"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#888888] dark:text-zinc-400 pointer-events-none" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={signUpConfirmPassword}
                    onChange={(e) => setSignUpConfirmPassword(e.target.value)}
                    placeholder="Re-enter password"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/[0.02] dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-sm text-[#222222] dark:text-white placeholder-[#888888] dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 focus:border-[#FF2E93] shadow-sm transition-all"
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full mt-3 py-3.5 px-6 rounded-2xl font-bold text-xs uppercase tracking-widest bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white shadow-[0_0_24px_rgba(255,46,147,0.5)] hover:shadow-[0_0_35px_rgba(255,46,147,0.75)] transition-all active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          )}

          {/* Bottom Switch Note */}
          <div className="mt-6 pt-5 border-t border-[#D9D9D9] dark:border-white/10 text-center">
            {mode === 'signin' ? (
              <p className="text-xs text-[#666666] dark:text-zinc-400">
                New to Romeo &amp; Juliet?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signup')}
                  className="text-[#FF2E93] font-semibold hover:underline cursor-pointer"
                >
                  Create an Account
                </button>
              </p>
            ) : (
              <p className="text-xs text-[#666666] dark:text-zinc-400">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="text-[#FF2E93] font-semibold hover:underline cursor-pointer"
                >
                  Sign In
                </button>
              </p>
            )}

            <div className="flex items-center justify-center gap-1.5 mt-3 text-[10px] text-[#888888] dark:text-zinc-500">
              <Shield className="w-3 h-3 text-[#FF2E93]" />
              <span>256-Bit SSL Encrypted &amp; Private Luxury Checkout</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
