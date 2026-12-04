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
  Check,
  Shield,
  Heart,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { sanitizeRedirectPath } from '../utils/format';

export const AuthPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const rawRedirect = searchParams.get('redirect');
  const redirectPath = sanitizeRedirectPath(rawRedirect, '/');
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
      if (result.user?.role === 'admin') {
        showToast('Welcome back to the Admin Atelier!', 'success');
        navigate(redirectPath.startsWith('/admin') ? redirectPath : '/admin');
      } else {
        showToast('Welcome back to Romeo & Juliet!', 'success');
        navigate(redirectPath);
      }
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
    <div className="min-h-screen w-full relative isolate z-10 transition-colors overflow-x-hidden bg-[#050505]">
      {/* Unified Full-Screen Widescreen Couple & Atelier Background (Desktop) */}
      <div
        className="hidden lg:block fixed inset-0 bg-cover bg-center bg-no-repeat pointer-events-none z-0"
        style={{
          backgroundImage: `url('/images/auth-couple-wide.jpg')`,
        }}
      />
      {/* Seamless full-screen dark moody vignette overlays (no center split) */}
      <div className="hidden lg:block fixed inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/30 pointer-events-none z-[1]" />
      <div className="hidden lg:block fixed inset-0 bg-gradient-to-r from-black/15 via-transparent to-black/45 pointer-events-none z-[1]" />

      {/* Ambient background glowing orbs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#FF2E93]/15 rounded-full blur-[160px] pointer-events-none z-[2]" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-[#FF4FA3]/10 rounded-full blur-[180px] pointer-events-none z-[2]" />

      {/* Full-Screen Container over Unified Background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="w-full min-h-screen grid grid-cols-1 lg:grid-cols-2 items-stretch relative z-10"
      >
        {/* ================================================================= */}
        {/* LEFT HALF: EDITORIAL STORYTELLING OVER COUPLE */}
        {/* ================================================================= */}
        <div className="relative w-full min-h-[460px] lg:min-h-screen overflow-hidden flex flex-col justify-end px-6 sm:px-10 lg:px-14 pt-28 pb-10 lg:pb-14">
          {/* Mobile-only image fallback so couple stays centered on small screens */}
          <div
            className="lg:hidden absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('/images/auth-couple.jpg')`,
            }}
          />
          <div className="lg:hidden absolute inset-0 bg-gradient-to-t from-[#050505] via-black/55 to-black/35 pointer-events-none" />

          {/* Bottom Editorial Copy */}
          <div className="relative z-10 mt-auto">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-white tracking-tight leading-[1.12] mb-4 drop-shadow-md">
              Begin Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-pink-100 to-[#FF85C0]">
                Beautiful Story.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-200 font-light leading-relaxed mb-6 max-w-md drop-shadow">
              Where unforgettable gifts find timeless expression. Discover artisanal treasures curated with passion for him & for her.
            </p>

            {/* Feature Pills */}
            <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs text-white/85 font-medium bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                <Heart className="w-3 h-3 text-[#FF2E93] fill-[#FF2E93]" />
                Velvet Box &amp; Wax Seal
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs text-white/85 font-medium bg-white/10 backdrop-blur-md px-3 py-1 rounded-full">
                <Check className="w-3 h-3 text-emerald-400" />
                Islandwide Express Delivery
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================= */}
        {/* RIGHT HALF: FROSTED GLASS AUTHENTICATION CARD OVER EXTENDED SCENE */}
        {/* ================================================================= */}
        <div className="w-full flex items-center justify-center px-4 sm:px-8 lg:px-12 pt-8 lg:pt-24 pb-12">
          <div className="w-full max-w-md relative rounded-[32px] backdrop-blur-2xl bg-white/85 dark:bg-[#0d0d14]/70 border border-[#D9D9D9] dark:border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.25)] dark:shadow-[0_25px_60px_rgba(0,0,0,0.75)] p-6 sm:p-10 flex flex-col justify-center overflow-hidden">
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
                className={`relative py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-200 cursor-pointer z-10 flex items-center justify-center ${mode === 'signin'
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
                className={`relative py-2.5 text-xs sm:text-sm font-semibold rounded-xl transition-colors duration-200 cursor-pointer z-10 flex items-center justify-center ${mode === 'signup'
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
        </div>
      </motion.div>
    </div>
  );
};
