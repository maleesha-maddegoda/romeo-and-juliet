import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, Heart, Sparkles } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { formatCurrency } from '../utils/format';
import { Product } from '../types';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { products: PRODUCTS } = useProducts();
  const [query, setQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'romeo' | 'juliet'>('all');
  const [results, setResults] = useState<Product[]>([]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setResults([]);
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      setResults([]);
      return;
    }

    const filtered = PRODUCTS.filter((item) => {
      const matchesCollection =
        selectedFilter === 'all' || item.collection === selectedFilter;
      const matchesText =
        item.name.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));

      return matchesCollection && matchesText;
    });

    setResults(filtered);
  }, [query, selectedFilter]);

  if (!isOpen) return null;

  const handleSelectProduct = (slug: string) => {
    navigate(`/product/${slug}`);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col justify-start bg-black/92 backdrop-blur-2xl p-4 sm:p-6 md:p-12 overflow-y-auto">
        {/* Top Header */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="max-w-4xl w-full mx-auto flex items-center justify-between pb-6 border-b border-zinc-800/80"
        >
          <div className="flex items-center space-x-2 text-white">
            <Sparkles className="w-5 h-5 text-[#FF1493] animate-pulse" />
            <span className="font-serif font-bold text-lg">Search Romeo & Juliet</span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors active:scale-90"
            aria-label="Close search overlay"
          >
            <X className="w-6 h-6" />
          </button>
        </motion.div>

        {/* Main Search Input & Filters */}
        <div className="max-w-4xl w-full mx-auto py-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            className="relative"
          >
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-[#FF1493]" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search watches, jewelry, hampers, silk gowns, leather sets..."
              className="w-full pl-14 pr-12 py-4 rounded-2xl bg-zinc-900/90 text-white placeholder-zinc-500 border border-[#FF1493]/35 focus:border-[#FF1493] focus:outline-none focus:ring-2 focus:ring-[#FF1493]/30 text-base sm:text-xl shadow-2xl transition-all"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-white p-1"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </motion.div>

          {/* Collection Filter Buttons */}
          <div className="flex items-center gap-2 mt-4 flex-wrap">
            <span className="text-xs text-zinc-400 uppercase tracking-wider mr-2 font-medium">Filter by:</span>
            {(['all', 'romeo', 'juliet'] as const).map((col) => (
              <button
                key={col}
                onClick={() => setSelectedFilter(col)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all active:scale-95 ${
                  selectedFilter === col
                    ? 'bg-[#FF1493] text-white shadow-[0_0_12px_#FF1493]'
                    : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
                }`}
              >
                {col === 'all' ? 'All Collections' : `For ${col}`}
              </button>
            ))}
          </div>

          {/* Results Area with Layout Animation */}
          <div className="mt-8">
            {query && results.length > 0 && (
              <div>
                <p className="text-xs uppercase tracking-wider text-zinc-400 mb-4 font-semibold">
                  Found {results.length} romantic {results.length === 1 ? 'gift idea' : 'gift ideas'}:
                </p>
                <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <AnimatePresence>
                    {results.map((product) => (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        onClick={() => handleSelectProduct(product.slug)}
                        className="p-3.5 rounded-2xl bg-zinc-900/85 border border-zinc-800 hover:border-[#FF1493]/50 flex items-center space-x-4 cursor-pointer group transition-all hover:bg-zinc-800/85 active:scale-98"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-16 h-16 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
                        />
                        <div className="flex-1 min-w-0">
                          <span className="text-[10px] uppercase font-bold tracking-wider text-[#FF1493]">
                            {product.collection === 'romeo' ? 'For Romeo' : 'For Juliet'} • {product.category}
                          </span>
                          <h4 className="text-sm font-semibold text-white group-hover:text-[#FF1493] truncate transition-colors">
                            {product.name}
                          </h4>
                          <p className="text-xs font-bold text-zinc-300 mt-0.5">
                            {formatCurrency(product.price)}
                          </p>
                        </div>
                        <ArrowRight className="w-4 h-4 text-zinc-500 group-hover:text-[#FF1493] group-hover:translate-x-1.5 transition-all shrink-0" />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </div>
            )}

            {query && results.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-16"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-500 mb-4 animate-float">
                  <Heart className="w-8 h-8 stroke-1 text-[#FF1493]" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-1">
                  No matching romantic gifts found
                </h3>
                <p className="text-sm text-zinc-400 max-w-md mx-auto">
                  Try searching for "Watch", "Jewelry", "Wallet", "Silk", "Hamper", or switch collection filters.
                </p>
              </motion.div>
            )}

            {!query && (
              <div className="text-center py-12 text-zinc-500">
                <p className="text-sm">Type any keyword above to discover gifts for your Romeo or Juliet.</p>
                <div className="flex flex-wrap justify-center gap-2 mt-4">
                  {['Chronograph', 'Mulberry Silk', 'Tuscan Leather', '18K Rose Gold', 'Preserved Roses', 'MagSafe Dock'].map(
                    (suggestion) => (
                      <button
                        key={suggestion}
                        onClick={() => setQuery(suggestion)}
                        className="text-xs px-3.5 py-1.5 rounded-full bg-zinc-900 hover:bg-[#FF1493]/20 hover:text-[#FF1493] text-zinc-400 border border-zinc-800 transition-colors active:scale-95"
                      >
                        {suggestion}
                      </button>
                    )
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </AnimatePresence>
  );
};
