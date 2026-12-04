import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

interface AnimatedPageProps {
  children: React.ReactNode;
  variant?: 'default' | 'romeo' | 'juliet';
}

export const AnimatedPage: React.FC<AnimatedPageProps> = ({ children, variant = 'default' }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="w-full relative"
    >
      {/* Route-specific ambient flash */}
      {variant === 'juliet' && (
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-[#FF1493]/15 to-transparent pointer-events-none -z-10 blur-2xl" />
      )}
      {variant === 'romeo' && (
        <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-zinc-200/50 dark:from-[#0e0e16]/80 to-transparent pointer-events-none -z-10 blur-xl" />
      )}
      {children}
    </motion.div>
  );
};
