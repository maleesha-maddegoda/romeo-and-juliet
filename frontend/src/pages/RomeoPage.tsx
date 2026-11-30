import React, { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronDown,
    Heart,
} from 'lucide-react';
import { ROMEO_CATEGORIES } from '../data/products';
import { useProducts } from '../context/ProductContext';
import { ProductCard } from '../components/ProductCard';
import { CategoryFilterBar } from '../components/CategoryFilterBar';
import { Product } from '../types';

interface RomeoPageProps {
    onQuickView: (product: Product) => void;
    onBuyNow: (product: Product) => void;
}

export const RomeoPage: React.FC<RomeoPageProps> = ({ onQuickView, onBuyNow }) => {
    const productSectionRef = useRef<HTMLDivElement | null>(null);
    const { products: PRODUCTS } = useProducts();

    // Filter & Sort state
    const [selectedCategory, setSelectedCategory] = useState<string>('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [sortBy, setSortBy] = useState<'featured' | 'newest' | 'price-asc' | 'price-desc' | 'popularity'>('featured');
    const [onlyInStock, setOnlyInStock] = useState(false);
    const [onlyDiscounted, setOnlyDiscounted] = useState(false);
    const [maxPrice, setMaxPrice] = useState<number>(50000);
    const [selectedOccasion, setSelectedOccasion] = useState<string>('All');

    const scrollToProducts = () => {
        productSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    // Romeo products only
    const romeoProducts = useMemo(() => {
        return PRODUCTS.filter((p) => p.collection === 'romeo');
    }, [PRODUCTS]);

    // Category dynamic item counts
    const categoryCounts = useMemo(() => {
        const counts: { [key: string]: number } = { All: romeoProducts.length };
        ROMEO_CATEGORIES.forEach((cat) => {
            if (cat !== 'All') {
                counts[cat] = romeoProducts.filter((p) => p.category === cat).length;
            }
        });
        return counts;
    }, [romeoProducts]);

    // Filtered & Sorted products
    const filteredProducts = useMemo(() => {
        return romeoProducts
            .filter((product) => {
                // Category
                if (selectedCategory !== 'All' && product.category !== selectedCategory) {
                    return false;
                }
                // Price
                if (product.price > maxPrice) {
                    return false;
                }
                // In stock
                if (onlyInStock && product.stockStatus !== 'in_stock') {
                    return false;
                }
                // Discount
                if (onlyDiscounted && (!product.originalPrice || product.originalPrice <= product.price)) {
                    return false;
                }
                // Occasion Tag
                if (selectedOccasion !== 'All' && !product.tags.some((t) => t.toLowerCase() === selectedOccasion.toLowerCase())) {
                    return false;
                }
                // Search
                if (searchQuery.trim()) {
                    const q = searchQuery.toLowerCase();
                    const match =
                        product.name.toLowerCase().includes(q) ||
                        product.subtitle.toLowerCase().includes(q) ||
                        product.description.toLowerCase().includes(q) ||
                        product.category.toLowerCase().includes(q) ||
                        product.tags.some((t) => t.toLowerCase().includes(q));
                    if (!match) return false;
                }
                return true;
            })
            .sort((a, b) => {
                if (sortBy === 'price-asc') return a.price - b.price;
                if (sortBy === 'price-desc') return b.price - a.price;
                if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
                if (sortBy === 'popularity') return b.reviewCount - a.reviewCount;
                return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
            });
    }, [romeoProducts, selectedCategory, maxPrice, onlyInStock, onlyDiscounted, selectedOccasion, searchQuery, sortBy]);

    const hasActiveFilters =
        selectedCategory !== 'All' ||
        searchQuery.trim() !== '' ||
        onlyInStock ||
        onlyDiscounted ||
        maxPrice < 50000 ||
        selectedOccasion !== 'All';

    const resetFilters = () => {
        setSelectedCategory('All');
        setSearchQuery('');
        setMaxPrice(50000);
        setOnlyInStock(false);
        setOnlyDiscounted(false);
        setSelectedOccasion('All');
        setSortBy('featured');
    };

    return (
        <div className="min-h-screen pt-20 pb-20">
            {/* 1. HERO SECTION WITH CINEMATIC CAMPAIGN BANNER (MODEL A) */}
            <section className="relative min-h-[460px] sm:min-h-[520px] rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-6 overflow-hidden flex items-center border border-[#D9D9D9] dark:border-[#FF1493]/25 shadow-2xl">
                {/* Cinematic Campaign Photography */}
                <div className="absolute inset-0">
                    <img
                        src="/images/models/romeo-hero.jpg"
                        alt="Romeo Collection - Campaign Hero"
                        className="w-full h-full object-cover object-center lg:object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#050507]/95 via-[#050507]/80 to-transparent sm:w-3/5" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050507] via-transparent to-black/30" />
                </div>

                <div className="max-w-7xl mx-auto px-6 sm:px-12 py-16 relative z-10 w-full text-left">
                    <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#121217]/90 border border-[#FF1493]/50 shadow-romeo-glow mb-4 backdrop-blur-md">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF1493] animate-pulse" />
                        <span className="text-xs uppercase tracking-widest font-semibold text-zinc-300">
                            The Gentleman's Destination — Campaign Editorial
                        </span>
                    </div>

                    <h1 className="text-4xl sm:text-6xl font-serif font-bold text-white tracking-tight drop-shadow-md">
                        For Your Romeo.
                    </h1>
                    <p className="text-base sm:text-lg text-zinc-300 max-w-md mt-3 font-light drop-shadow">
                        Discover his style. Find his favourites. Make him smile with curated menswear, horology, and lifestyle gifts.
                    </p>

                    <div className="mt-8">
                        <button
                            onClick={scrollToProducts}
                            className="py-3.5 px-8 rounded-2xl bg-[#0e0e13]/90 hover:bg-[#161620] text-white font-semibold text-xs uppercase tracking-wider border border-[#FF1493]/70 shadow-romeo-glow hover:shadow-neon-pink transition-all inline-flex items-center gap-2 backdrop-blur-md"
                        >
                            <span>Shop Collection ({romeoProducts.length} Pieces)</span>
                            <ChevronDown className="w-4 h-4 text-[#FF1493]" />
                        </button>
                    </div>
                </div>
            </section>

            {/* 2. MODERN CATEGORY BUTTONS & FILTER BAR */}
            <CategoryFilterBar
                categories={ROMEO_CATEGORIES}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                collection="romeo"
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                sortBy={sortBy}
                onSortChange={setSortBy}
                maxPrice={maxPrice}
                defaultMaxPrice={50000}
                onMaxPriceChange={setMaxPrice}
                onlyInStock={onlyInStock}
                onToggleInStock={setOnlyInStock}
                onlyDiscounted={onlyDiscounted}
                onToggleDiscounted={setOnlyDiscounted}
                onResetFilters={resetFilters}
                hasActiveFilters={hasActiveFilters}
            />

            {/* 3. PRODUCT LISTING */}
            <section ref={productSectionRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">

                {/* Product Grid with Smooth Layout Animation */}
                {filteredProducts.length > 0 ? (
                    <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <AnimatePresence>
                            {filteredProducts.map((product) => (
                                <motion.div
                                    key={product.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.94 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.94 }}
                                    transition={{ duration: 0.25 }}
                                >
                                    <ProductCard
                                        product={product}
                                        onQuickView={onQuickView}
                                        onBuyNow={onBuyNow}
                                    />
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                ) : (
                    /* Empty state */
                    <div className="text-center py-20 px-4 rounded-3xl bg-white dark:bg-[#0d0d12] border border-[#D9D9D9] dark:border-zinc-800/80 max-w-lg mx-auto shadow-sm">
                        <div className="w-16 h-16 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-[#D9D9D9] dark:border-zinc-800 flex items-center justify-center text-[#666666] dark:text-zinc-500 mx-auto mb-4">
                            <Heart className="w-8 h-8 stroke-1" />
                        </div>
                        <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white mb-2">
                            No matching items found for Romeo
                        </h3>
                        <p className="text-xs text-[#666666] dark:text-zinc-400 mb-6 max-w-sm mx-auto">
                            We couldn't find any products matching your specific combination of filters.
                        </p>
                        <button
                            onClick={resetFilters}
                            className="py-2.5 px-6 rounded-xl bg-[#FF1493] hover:bg-[#FF2A9D] text-white text-xs font-semibold shadow-[0_0_15px_rgba(255,20,147,0.4)] transition-all cursor-pointer"
                        >
                            Clear All Filters
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};
