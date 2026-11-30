import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Loader2,
  Copy,
  Check,
} from 'lucide-react';
import { useStoreData } from '../context/StoreDataContext';

interface FaqItem {
  id: number;
  q: string;
  a: string;
}

const ESSENTIAL_FAQS: FaqItem[] = [
  {
    id: 1,
    q: 'How does delivery and surprise timing work?',
    a: 'We offer express delivery across Sri Lanka. In Colombo and suburbs, we provide same-day or exact-hour scheduled delivery for anniversaries and birthdays. Islandwide delivery takes 2–3 business days. You can specify an exact date and time window for the surprise arrival.',
  },
  {
    id: 2,
    q: 'Will the package reveal what is inside before it is opened?',
    a: 'Never. All deliveries arrive in unmarked, heavy matte-black protective outer parcels with zero external branding or item descriptions. The luxurious presentation box—tied with hot-pink silk ribbon and wax emblem—remains a secret until opened.',
  },
  {
    id: 3,
    q: 'Can I add a personalized handwritten note?',
    a: 'Yes, with our compliments. During checkout or via our concierge form, write your message. Our in-house calligrapher transcribes your words onto textured 300 GSM cotton rag cardstock, sealed inside an envelope with hot pink wax.',
  },
  {
    id: 4,
    q: 'How does payment and size verification work?',
    a: 'Before dispatch, our concierge privately contacts you via WhatsApp or phone to confirm sizing (rings, apparel, shoes), delivery instructions, and preferred payment (Cash on Delivery, Bank Transfer, or secure Payment Link).',
  },
];

export const ContactPage: React.FC = () => {
  const { addInquiry } = useStoreData();

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Gifting Advice');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  // Copy state
  const [copiedField, setCopiedField] = useState<string | null>(null);

  // FAQ State
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setError('Please provide your name, email address, and message.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      addInquiry({
        name: name.trim(),
        email: email.trim(),
        subject,
        message: message.trim(),
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <div className="min-h-screen pt-24 pb-28 text-[#222222] dark:text-white overflow-hidden transition-colors">
      
      {/* Background ambient radial glow */}
      <div className="absolute top-28 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-[#FF2E93]/10 dark:bg-[#FF1493]/10 rounded-full blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* 1. MINIMALIST HERO HEADER */}
        {/* ========================================================= */}
        <section className="text-center max-w-2xl mx-auto pt-8 pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Clean Serif Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-[#222222] dark:text-white tracking-tight leading-[1.18]">
              We Are Here For Your{' '}
              <span className="bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] bg-clip-text text-transparent">
                Love Story
              </span>
            </h1>

            {/* Single Concise 1-Line Subtitle */}
            <p className="text-sm sm:text-base text-[#666666] dark:text-zinc-300 mt-4 font-light leading-relaxed">
              Have questions about bespoke hampers, sizing, or secret deliveries? Connect with our dedicated concierge.
            </p>
          </motion.div>
        </section>

        {/* ========================================================= */}
        {/* 2. STREAMLINED TWO-COLUMN CONTACT SECTION */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* --------------------------------------------------------- */}
          {/* LEFT COLUMN: CLEAN "SEND US A MESSAGE" FORM (7 cols) */}
          {/* --------------------------------------------------------- */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 sm:p-9 rounded-3xl bg-white dark:bg-[#141418]/75 border border-[#D9D9D9] dark:border-white/10 shadow-sm dark:shadow-2xl backdrop-blur-xl"
            >
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white">
                Send Us a Message
              </h2>
              <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-1 mb-6 font-light">
                Leave your note below and our concierge will respond within two hours.
              </p>

              {/* Inline Confirmation State */}
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-10 px-6 text-center rounded-2xl bg-[#FAFAFC] dark:bg-white/[0.02] border border-[#FF2E93]/30 shadow-sm space-y-3.5 my-2"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#222222] dark:text-white">
                    Message Sent
                  </h3>
                  <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-300 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you, <strong className="text-[#222222] dark:text-white">{name}</strong>. Your note regarding <span className="text-[#FF2E93] font-medium">{subject}</span> has been received. Our concierge will reply to <span className="underline text-[#222222] dark:text-white">{email}</span> shortly.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="mt-3 px-5 py-2 rounded-xl text-xs font-semibold text-[#FF2E93] bg-[#FF2E93]/10 hover:bg-[#FF2E93]/20 border border-[#FF2E93]/30 transition-all cursor-pointer active:scale-95"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
                  
                  {/* Validation Error Message */}
                  {error && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-500 text-xs"
                    >
                      {error}
                    </motion.div>
                  )}

                  {/* Field 1: Name & Email Address (Side-by-Side) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#222222] dark:text-zinc-300 mb-1.5">
                        Your Name <span className="text-[#FF2E93]">*</span>
                      </label>
                      <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Maya Jayawardena"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] dark:bg-white/[0.04] text-[#222222] dark:text-white placeholder-[#666666] dark:placeholder-zinc-500 border border-[#D9D9D9] dark:border-white/10 text-xs focus:border-[#FF2E93] focus:ring-1 focus:ring-[#FF2E93]/30 focus:shadow-[0_0_12px_rgba(255,46,147,0.2)] focus:outline-none transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#222222] dark:text-zinc-300 mb-1.5">
                        Email Address <span className="text-[#FF2E93]">*</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. maya@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] dark:bg-white/[0.04] text-[#222222] dark:text-white placeholder-[#666666] dark:placeholder-zinc-500 border border-[#D9D9D9] dark:border-white/10 text-xs focus:border-[#FF2E93] focus:ring-1 focus:ring-[#FF2E93]/30 focus:shadow-[0_0_12px_rgba(255,46,147,0.2)] focus:outline-none transition-all"
                      />
                    </div>
                  </div>

                  {/* Field 2: Subject Dropdown */}
                  <div>
                    <label className="block text-xs font-medium text-[#222222] dark:text-zinc-300 mb-1.5">
                      Subject
                    </label>
                    <div className="relative">
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] dark:bg-[#17171d] text-[#222222] dark:text-white border border-[#D9D9D9] dark:border-white/10 text-xs focus:border-[#FF2E93] focus:ring-1 focus:ring-[#FF2E93]/30 focus:shadow-[0_0_12px_rgba(255,46,147,0.2)] focus:outline-none transition-all appearance-none cursor-pointer"
                      >
                        <option value="General Gifting Advice">General Gifting Advice</option>
                        <option value="Bespoke Couples Hamper">Bespoke Couples Hamper</option>
                        <option value="Surprise Delivery & Scheduling">Surprise Delivery & Scheduling</option>
                        <option value="Order & Sizing Inquiry">Order & Sizing Inquiry</option>
                      </select>
                      <ChevronDown className="w-4 h-4 text-[#666666] dark:text-zinc-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    </div>
                  </div>

                  {/* Field 3: Message Textarea */}
                  <div>
                    <label className="block text-xs font-medium text-[#222222] dark:text-zinc-300 mb-1.5">
                      Your Message <span className="text-[#FF2E93]">*</span>
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your thoughts, dates, sizing questions, or custom wishes..."
                      className="w-full px-4 py-3 rounded-xl bg-[#FAFAFC] dark:bg-white/[0.04] text-[#222222] dark:text-white placeholder-[#666666] dark:placeholder-zinc-500 border border-[#D9D9D9] dark:border-white/10 text-xs focus:border-[#FF2E93] focus:ring-1 focus:ring-[#FF2E93]/30 focus:shadow-[0_0_12px_rgba(255,46,147,0.2)] focus:outline-none resize-none transition-all"
                    />
                  </div>

                  {/* Field 4: Single Luminous Hot Pink Button */}
                  <motion.button
                    whileHover={{ y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 px-6 rounded-2xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] via-[#FF4FA3] to-[#FF85C0] hover:from-[#FF4FA3] hover:to-[#FF69B4] text-white shadow-[0_0_20px_rgba(255,46,147,0.35)] hover:shadow-[0_0_28px_rgba(255,46,147,0.55)] transition-all flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-white" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        <span>Send Message</span>
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>

          {/* --------------------------------------------------------- */}
          {/* RIGHT COLUMN: MINIMAL "DIRECT CONCIERGE" CARD (5 cols) */}
          {/* --------------------------------------------------------- */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#141418]/75 border border-[#D9D9D9] dark:border-white/10 shadow-sm dark:shadow-xl backdrop-blur-xl"
            >
              {/* Card Header */}
              <div className="border-b border-[#D9D9D9] dark:border-white/[0.08] pb-5">
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#222222] dark:text-white">
                  Direct Concierge
                </h3>
                <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1 font-light">
                  Private client care for your romantic inquiries
                </p>
              </div>

              {/* 4 Essential Details */}
              <div className="py-6 space-y-4 text-xs">
                
                {/* 1. Phone */}
                <div className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#FAFAFC] dark:hover:bg-white/[0.03] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] flex items-center justify-center text-[#FF2E93] shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-semibold text-[#222222] dark:text-white">
                        Phone
                      </span>
                      <a
                        href="tel:+94771234567"
                        className="text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] transition-colors"
                      >
                        +94 77 123 4567
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('+94771234567', 'phone')}
                    className="p-1.5 rounded-lg text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                    title="Copy Phone"
                  >
                    {copiedField === 'phone' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* 2. Email */}
                <div className="flex items-center justify-between p-2.5 rounded-2xl hover:bg-[#FAFAFC] dark:hover:bg-white/[0.03] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] flex items-center justify-center text-[#FF2E93] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="block font-semibold text-[#222222] dark:text-white">
                        Email
                      </span>
                      <a
                        href="mailto:concierge@romeoandjuliet.lk"
                        className="text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] transition-colors"
                      >
                        concierge@romeoandjuliet.lk
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={() => handleCopy('concierge@romeoandjuliet.lk', 'email')}
                    className="p-1.5 rounded-lg text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white transition-colors cursor-pointer"
                    title="Copy Email"
                  >
                    {copiedField === 'email' ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* 3. Atelier */}
                <div className="flex items-center gap-3 p-2.5 rounded-2xl">
                  <div className="w-9 h-9 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] flex items-center justify-center text-[#FF2E93] shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#222222] dark:text-white">
                      Atelier
                    </span>
                    <span className="text-[#666666] dark:text-zinc-400">
                      Ward Place, Colombo 07, Sri Lanka
                    </span>
                  </div>
                </div>

                {/* 4. Hours */}
                <div className="flex items-center gap-3 p-2.5 rounded-2xl">
                  <div className="w-9 h-9 rounded-xl bg-[#F5F5F7] dark:bg-white/[0.04] flex items-center justify-center text-[#FF2E93] shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block font-semibold text-[#222222] dark:text-white">
                      Hours
                    </span>
                    <span className="text-[#666666] dark:text-zinc-400">
                      Mon–Sun, 9:00 AM – 9:00 PM
                    </span>
                  </div>
                </div>

              </div>

              {/* Instant WhatsApp Button */}
              <div className="pt-2 border-t border-[#D9D9D9] dark:border-white/[0.08]">
                <a
                  href="https://wa.me/94771234567"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 px-4 rounded-2xl font-semibold text-xs uppercase tracking-wider bg-emerald-50 dark:bg-emerald-600/15 hover:bg-emerald-100 dark:hover:bg-emerald-600/25 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/35 hover:border-emerald-400 shadow-sm flex items-center justify-center gap-2 transition-all active:scale-98 group"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-500 group-hover:scale-110 transition-transform" />
                  <span>Instant WhatsApp Assistance</span>
                </a>
              </div>
            </motion.div>
          </div>

        </div>

        {/* ========================================================= */}
        {/* 3. MINIMALIST SINGLE-COLUMN FAQ SECTION */}
        {/* ========================================================= */}
        <section id="faqs" className="mt-20 sm:mt-24 pt-16 border-t border-[#D9D9D9] dark:border-white/[0.08] max-w-3xl mx-auto text-left">
          
          {/* Centered Heading */}
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222] dark:text-white">
              Frequently Asked Questions
            </h2>
            <p className="text-xs sm:text-sm text-[#666666] dark:text-zinc-400 mt-2 font-light">
              Everything you need to know about our discrete packaging, secret timing, and bespoke service.
            </p>
          </div>

          {/* Clean Accordion List */}
          <div className="border-t border-[#D9D9D9] dark:border-white/[0.08]">
            {ESSENTIAL_FAQS.map((faq) => {
              const isOpen = openFaq === faq.id;
              return (
                <div
                  key={faq.id}
                  className="border-b border-[#D9D9D9] dark:border-white/[0.08]"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                    className="w-full py-5 sm:py-6 text-left flex items-center justify-between gap-4 transition-colors cursor-pointer group"
                  >
                    <span
                      className={`text-base sm:text-lg font-serif font-medium transition-colors ${
                        isOpen
                          ? 'text-[#FF2E93]'
                          : 'text-[#222222] dark:text-zinc-200 group-hover:text-[#FF2E93]'
                      }`}
                    >
                      {faq.q}
                    </span>

                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-base font-medium transition-all duration-200 ${
                        isOpen
                          ? 'bg-[#FF2E93] text-white shadow-[0_0_12px_rgba(255,46,147,0.35)]'
                          : 'bg-[#F5F5F7] dark:bg-white/[0.05] text-[#666666] dark:text-zinc-400 group-hover:text-[#FF2E93]'
                      }`}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 text-xs sm:text-sm text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
                          {faq.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </section>

      </div>
    </div>
  );
};
