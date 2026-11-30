import React from 'react';
import { FileText, Lock } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-24 text-[#222222] dark:text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="pb-6 mb-8 border-b border-[#D9D9D9] dark:border-zinc-800">
        <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#FF1493] font-semibold mb-2">
          <Lock className="w-3.5 h-3.5" />
          <span>Customer Discretion & Privacy</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222] dark:text-white">Privacy Policy</h1>
        <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">Last Updated: February 2026</p>
      </div>

      <div className="space-y-6 text-sm text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">1. Romantic Discretion Commitment</h2>
          <p>
            At Romeo & Juliet, we understand that surprise gifts require the utmost confidentiality. We will never disclose the contents of your order, delivery timing, or the recipient’s contact information to third parties without your explicit authorization.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">2. Information We Collect</h2>
          <p>
            When placing an order request or contacting our concierge, we collect your name, phone number, email address, delivery address, and personalized gift card messages. This information is utilized strictly to organize courier delivery and customer service.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">3. Payment Information</h2>
          <p>
            We do not collect or store credit card credentials on this website. Our order requests operate through direct manual concierge coordination (Cash on Delivery or direct verified bank transfer), keeping your financial data completely secure.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">4. Contact & Inquiries</h2>
          <p>
            For privacy inquiries or data removal requests, please write to our Data Officer at <strong className="text-[#222222] dark:text-white">privacy@romeoandjuliet.lk</strong>.
          </p>
        </section>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-24 text-[#222222] dark:text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="pb-6 mb-8 border-b border-[#D9D9D9] dark:border-zinc-800">
        <div className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-[#FF1493] font-semibold mb-2">
          <FileText className="w-3.5 h-3.5" />
          <span>Terms of Service</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-[#222222] dark:text-white">Terms & Conditions</h1>
        <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">Effective Date: February 2026</p>
      </div>

      <div className="space-y-6 text-sm text-[#666666] dark:text-zinc-300 leading-relaxed font-light">
        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">1. Nature of Order Requests</h2>
          <p>
            Submissions on romeoandjuliet.lk constitute non-binding purchase requests. No contract of sale is final until our concierge verifies item availability, confirms delivery specifics, and receives customer confirmation.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">2. Pricing & Currency</h2>
          <p>
            All listed prices are displayed in Sri Lankan Rupees (LKR) unless explicitly toggled otherwise. Prices include complimentary signature gift wrapping. Delivery fees apply outside promotional thresholds.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">3. Exchange & Returns</h2>
          <p>
            Apparel and footwear can be exchanged for alternate sizing within 7 days of delivery, provided items are unworn with original tags attached. Bespoke engraved items and personalized preserved florals are custom-crafted and exempt from routine returns.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">4. Authenticity Guarantee</h2>
          <p>
            Romeo & Juliet guarantees that all jewelry, watches, fine leathers, and silk textiles are genuine and match the documented specifications.
          </p>
        </section>
      </div>
    </div>
  );
};
