import React from 'react';
import { Link } from 'react-router-dom';

interface BrandLogoProps {
  className?: string;
  onClick?: () => void;
  iconOnly?: boolean;
  forceLightText?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  onClick,
  iconOnly = false,
  forceLightText = false,
}) => {
  return (
    <Link
      to="/"
      onClick={onClick}
      className={`inline-flex items-center gap-2.5 group select-none transition-transform duration-200 active:scale-95 ${className}`}
      aria-label="Romeo & Juliet - Home"
    >
      {/* 1. BRAND EMBLEM (Cropped Heart & Rose Mark, No Dark Box) */}
      <div className="relative shrink-0 flex items-center justify-center">
        <img
          src="/logo-icon.png"
          alt="Romeo & Juliet emblem"
          className="h-[30px] w-auto sm:h-[38px] object-contain transition-all duration-300 group-hover:scale-105 drop-shadow-[0_1px_6px_rgba(255,46,147,0.35)] dark:drop-shadow-[0_0_12px_rgba(255,46,147,0.65)] group-hover:drop-shadow-[0_0_16px_rgba(255,46,147,0.85)]"
        />
      </div>

      {/* 2. CRISP EDITORIAL SERIF TYPOGRAPHY LOCKUP */}
      {!iconOnly && (
        <span
          className={`font-serif text-[18px] sm:text-[20px] font-bold tracking-tight whitespace-nowrap leading-none transition-colors duration-200 flex items-baseline ${
            forceLightText ? 'text-white' : 'text-[#222222] dark:text-white'
          }`}
        >
          <span>Romeo</span>
          <span className="mx-1 text-[#FF2E93] font-serif italic font-normal text-[20px] sm:text-[22px] drop-shadow-[0_0_8px_rgba(255,46,147,0.45)]">
            &amp;
          </span>
          <span>Juliet</span>
        </span>
      )}
    </Link>
  );
};
