import React, { useState, useMemo, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingBag,
  MessageCircle,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  Truck,
  Gift,
  Eye,
  ExternalLink,
  Sun,
  Moon,
  LogOut,
  ChevronDown,
  ChevronRight,
  Sparkles,
  ShieldAlert,
  ShieldCheck,
  AlertCircle,
  X,
  FileText,
  DollarSign,
  TrendingUp,
  MapPin,
  Phone,
  Mail,
  User,
  Heart,
  Tag,
  Menu,
  Upload,
  Image as ImageIcon,
  Star,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useProducts } from '../context/ProductContext';
import { useStoreData } from '../context/StoreDataContext';
import { useTheme } from '../context/ThemeContext';
import { Product, OrderRequest, OrderStatus, ConciergeInquiry, CollectionType } from '../types';
import { ROMEO_CATEGORIES, JULIET_CATEGORIES } from '../data/products';
import { formatCurrency } from '../utils/format';
import { useToast } from '../components/Toast';

type AdminTab = 'overview' | 'products' | 'orders' | 'inquiries';

const STATUS_COLORS: Record<OrderStatus, { bg: string; text: string; border: string }> = {
  Pending: {
    bg: 'bg-amber-500/10 dark:bg-amber-500/15',
    text: 'text-amber-600 dark:text-amber-400',
    border: 'border-amber-500/30',
  },
  'Gift Wrapping': {
    bg: 'bg-[#FF2E93]/10 dark:bg-[#FF2E93]/15',
    text: 'text-[#FF2E93]',
    border: 'border-[#FF2E93]/30',
  },
  'Out for Delivery': {
    bg: 'bg-sky-500/10 dark:bg-sky-500/15',
    text: 'text-sky-600 dark:text-sky-400',
    border: 'border-sky-500/30',
  },
  Delivered: {
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    text: 'text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-500/30',
  },
};

// Client-side image compressor: scales high-res local uploads to max 1200px JPEG to fit efficiently in localStorage
const compressImageFile = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      const img = new window.Image();
      img.onload = () => {
        const MAX_DIMENSION = 1200;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_DIMENSION) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          }
        } else {
          if (height > MAX_DIMENSION) {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', 0.82);
          resolve(dataUrl);
        } else {
          resolve(readerEvent.target?.result as string);
        }
      };
      img.onerror = () => reject(new Error('Failed to load image file'));
      img.src = readerEvent.target?.result as string;
    };
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};

export const AdminPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, isAdmin, logout, loginAsDemo } = useAuth();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const { orders, inquiries, updateOrderStatus, updateInquiryStatus, deleteInquiry } = useStoreData();
  const { theme, toggleTheme } = useTheme();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Product Management State
  const [productSearch, setProductSearch] = useState('');
  const [productCollectionFilter, setProductCollectionFilter] = useState<'all' | 'romeo' | 'juliet'>('all');
  const [productCategoryFilter, setProductCategoryFilter] = useState('All');
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);

  // Order Management State
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('All');
  const [selectedOrder, setSelectedOrder] = useState<OrderRequest | null>(null);

  // Inquiries State
  const [inquiryFilter, setInquiryFilter] = useState<'all' | 'Unread' | 'Resolved'>('all');
  const [viewingInquiry, setViewingInquiry] = useState<ConciergeInquiry | null>(null);

  // Form State for Add / Edit Product
  const [formName, setFormName] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [formDescription, setFormDescription] = useState('');
  const [formPrice, setFormPrice] = useState<number>(10000);
  const [formOriginalPrice, setFormOriginalPrice] = useState<number>(0);
  const [formCollection, setFormCollection] = useState<CollectionType>('romeo');
  const [formCategory, setFormCategory] = useState<string>('Fashion & Clothing');
  const [formImage, setFormImage] = useState('');
  const [formGallery, setFormGallery] = useState<string[]>([]);
  const [newImageUrl, setNewImageUrl] = useState('');
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [formInStock, setFormInStock] = useState(true);
  const [formSpecialOffer, setFormSpecialOffer] = useState(false);

  // If user is not logged in or not admin, show appropriate screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl p-8 backdrop-blur-xl bg-white/90 dark:bg-[#121217]/90 border border-[#D9D9D9] dark:border-white/10 shadow-2xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/30 flex items-center justify-center text-[#FF2E93] mx-auto mb-4">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#222222] dark:text-white">
            Admin Access Required
          </h2>
          <p className="text-sm text-[#666666] dark:text-zinc-400 mt-2 mb-6">
            The Romeo & Juliet Management Atelier is reserved for store administrators.
          </p>
          <div className="space-y-3">
            {import.meta.env.DEV && (
              <button
                onClick={() => loginAsDemo('admin')}
                className="w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm hover:brightness-110 cursor-pointer"
              >
                Sign In as Demo Admin
              </button>
            )}
            <Link
              to="/auth?redirect=/admin"
              className="block w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-black/[0.04] dark:bg-white/[0.06] text-[#222222] dark:text-white hover:text-[#FF2E93]"
            >
              Go to Login Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center px-4">
        <div className="max-w-md w-full rounded-3xl p-8 backdrop-blur-xl bg-white/90 dark:bg-[#121217]/90 border border-[#D9D9D9] dark:border-white/10 shadow-2xl text-center">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-500 mx-auto mb-4">
            <ShieldAlert className="w-7 h-7" />
          </div>
          <h2 className="text-2xl font-serif font-bold text-[#222222] dark:text-white">
            Customer Account Detected
          </h2>
          <p className="text-sm text-[#666666] dark:text-zinc-400 mt-2 mb-6">
            You are currently signed in as a customer (<strong>{user?.name}</strong>). To manage inventory and orders, please switch to the Admin profile.
          </p>
          <div className="space-y-3">
            {import.meta.env.DEV && (
              <button
                onClick={() => {
                  loginAsDemo('admin');
                  showToast('Switched to Demo Admin account.', 'success');
                }}
                className="w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm cursor-pointer"
              >
                Switch to Demo Admin
              </button>
            )}
            <button
              onClick={() => {
                logout();
                navigate('/auth?redirect=/admin');
              }}
              className="block w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm cursor-pointer"
            >
              Sign Out &amp; Log In as Admin
            </button>
            <Link
              to="/"
              className="block w-full py-3 px-4 rounded-xl font-semibold text-xs uppercase tracking-wider bg-black/[0.04] dark:bg-white/[0.06] text-[#222222] dark:text-white"
            >
              Return to Live Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // KPI Calculations
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingOrdersCount = orders.filter((o) => o.status === 'Pending' || o.status === 'pending_confirmation').length;
  const romeoProductsCount = products.filter((p) => p.collection === 'romeo').length;
  const julietProductsCount = products.filter((p) => p.collection === 'juliet').length;
  const unreadInquiriesCount = inquiries.filter((inq) => inq.status === 'Unread').length;

  // Filtered Products for Management
  const filteredAdminProducts = products.filter((p) => {
    if (productCollectionFilter !== 'all' && p.collection !== productCollectionFilter) return false;
    if (productCategoryFilter !== 'All' && p.category !== productCategoryFilter) return false;
    if (productSearch.trim()) {
      const q = productSearch.toLowerCase();
      return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || p.id.toLowerCase().includes(q);
    }
    return true;
  });

  // Filtered Orders for Management
  const filteredOrders = orders.filter((o) => {
    if (orderStatusFilter !== 'All' && o.status !== orderStatusFilter) return false;
    if (orderSearch.trim()) {
      const q = orderSearch.toLowerCase();
      return (
        o.orderNumber.toLowerCase().includes(q) ||
        o.customer.fullName.toLowerCase().includes(q) ||
        o.customer.city.toLowerCase().includes(q) ||
        o.customer.phone.includes(q)
      );
    }
    return true;
  });

  // Filtered Inquiries
  const filteredInquiries = inquiries.filter((inq) => {
    if (inquiryFilter !== 'all' && inq.status !== inquiryFilter) return false;
    return true;
  });

  // Local File Upload Handler for multiple images
  const handleLocalImageFiles = async (files: FileList | File[]) => {
    setIsUploadingImage(true);
    try {
      const uploadPromises: Promise<string>[] = [];
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        if (file.type.startsWith('image/')) {
          uploadPromises.push(compressImageFile(file));
        }
      }
      const dataUrls = await Promise.all(uploadPromises);
      if (dataUrls.length > 0) {
        setFormGallery((prev) => {
          const updated = [...prev, ...dataUrls];
          if (!formImage && updated.length > 0) {
            setFormImage(updated[0]);
          }
          return updated;
        });
        showToast(`Uploaded ${dataUrls.length} image(s) from your device!`, 'success');
      }
    } catch {
      showToast('Error processing image upload. Please try again.', 'alert');
    } finally {
      setIsUploadingImage(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleAddImageUrl = () => {
    if (!newImageUrl.trim()) return;
    const url = newImageUrl.trim();
    setFormGallery((prev) => [...prev, url]);
    if (!formImage) setFormImage(url);
    setNewImageUrl('');
    showToast('Image URL added to gallery.', 'info');
  };

  const handleRemoveGalleryImage = (indexToRemove: number) => {
    setFormGallery((prev) => {
      const filtered = prev.filter((_, idx) => idx !== indexToRemove);
      if (filtered.length > 0) {
        setFormImage(filtered[0]);
      } else {
        setFormImage('');
      }
      return filtered;
    });
  };

  const handleSetPrimaryImage = (indexToPrimary: number) => {
    setFormGallery((prev) => {
      const selected = prev[indexToPrimary];
      const rest = prev.filter((_, idx) => idx !== indexToPrimary);
      const reordered = [selected, ...rest];
      setFormImage(selected);
      return reordered;
    });
    showToast('Set as primary product image!', 'info');
  };

  // Handle open add / edit product modal
  const handleOpenProductModal = (prod?: Product) => {
    if (prod) {
      setEditingProduct(prod);
      setFormName(prod.name);
      setFormSubtitle(prod.subtitle || '');
      setFormDescription(prod.description || '');
      setFormPrice(prod.price);
      setFormOriginalPrice(prod.originalPrice || 0);
      setFormCollection(prod.collection);
      setFormCategory(prod.category);
      setFormImage(prod.image);
      const gallery = prod.galleryImages && prod.galleryImages.length > 0
        ? [...prod.galleryImages]
        : (prod.image ? [prod.image] : []);
      if (prod.image && !gallery.includes(prod.image)) {
        gallery.unshift(prod.image);
      }
      setFormGallery(gallery);
      setFormInStock(prod.stockStatus !== 'out_of_stock');
      setFormSpecialOffer(!!prod.originalPrice && prod.originalPrice > prod.price);
    } else {
      setEditingProduct(null);
      setFormName('');
      setFormSubtitle('');
      setFormDescription('');
      setFormPrice(12500);
      setFormOriginalPrice(0);
      setFormCollection('romeo');
      setFormCategory('Fashion & Clothing');
      const defaultImg = 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1000&q=80';
      setFormImage(defaultImg);
      setFormGallery([defaultImg]);
      setFormInStock(true);
      setFormSpecialOffer(false);
    }
    setNewImageUrl('');
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice) {
      showToast('Please provide a product title and price.', 'alert');
      return;
    }

    const fallbackImg = 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=80';
    const galleryToSave = formGallery.length > 0
      ? formGallery
      : (formImage.trim() ? [formImage.trim()] : [fallbackImg]);
    const primaryImage = galleryToSave[0] || fallbackImg;

    if (editingProduct) {
      updateProduct(editingProduct.id, {
        name: formName.trim(),
        subtitle: formSubtitle.trim() || 'Handcrafted luxury selection for two',
        description: formDescription.trim() || 'A signature luxury offering by Romeo & Juliet Atelier.',
        price: Number(formPrice),
        originalPrice: formSpecialOffer && formOriginalPrice > formPrice ? Number(formOriginalPrice) : undefined,
        collection: formCollection,
        category: formCategory,
        image: primaryImage,
        galleryImages: galleryToSave,
        stockStatus: formInStock ? 'in_stock' : 'out_of_stock',
      });
      showToast(`Updated "${formName}" with ${galleryToSave.length} image(s)!`, 'success');
    } else {
      addProduct({
        name: formName.trim(),
        slug: formName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
        subtitle: formSubtitle.trim() || 'Curated luxury romantic gift',
        description: formDescription.trim() || 'A bespoke selection handcrafted for intimate celebration.',
        price: Number(formPrice),
        originalPrice: formSpecialOffer && formOriginalPrice > formPrice ? Number(formOriginalPrice) : undefined,
        collection: formCollection,
        category: formCategory,
        image: primaryImage,
        galleryImages: galleryToSave,
        stockStatus: formInStock ? 'in_stock' : 'out_of_stock',
        rating: 5,
        reviewCount: 1,
        tags: [formCollection, formCategory],
        specifications: { Material: 'Luxury Craftsmanship', Origin: 'Curated Import' },
      });
      showToast(`Added "${formName}" with ${galleryToSave.length} image(s)!`, 'success');
    }

    setIsProductModalOpen(false);
  };

  const handleConfirmDelete = () => {
    if (deletingProduct) {
      deleteProduct(deletingProduct.id);
      showToast(`Deleted "${deletingProduct.name}" from catalog.`, 'info');
      setDeletingProduct(null);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFC] dark:bg-[#09090B] text-[#222222] dark:text-zinc-200 flex flex-col md:flex-row transition-colors duration-200">
      
      {/* ========================================================= */}
      {/* SIDEBAR NAVIGATION (Desktop & Mobile Drawer) */}
      {/* ========================================================= */}
      <aside className="w-full md:w-64 lg:w-72 bg-white dark:bg-[#121217] border-b md:border-b-0 md:border-r border-[#D9D9D9] dark:border-white/[0.08] flex flex-col shrink-0 z-30">
        
        {/* Sidebar Header */}
        <div className="p-5 flex items-center justify-between border-b border-[#D9D9D9] dark:border-white/[0.08]">
          <BrandLogo />
          <div className="flex items-center gap-1 md:hidden">
            <button
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="p-2 rounded-xl bg-black/[0.04] dark:bg-white/[0.06] text-[#222222] dark:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sidebar Body Navigation */}
        <div className={`p-4 space-y-1.5 flex-1 ${mobileSidebarOpen ? 'block' : 'hidden md:block'}`}>
          <div className="px-3 py-2 text-[10px] uppercase font-bold tracking-widest text-[#FF2E93]">
            Store Administration
          </div>

          <button
            onClick={() => {
              setActiveTab('overview');
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'bg-[#FF2E93] text-white font-semibold shadow-[0_4px_16px_rgba(255,46,147,0.4)]'
                : 'text-[#666666] dark:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#222222] dark:hover:text-white'
            }`}
          >
            <LayoutDashboard className="w-4 h-4 shrink-0" />
            <span>Overview</span>
          </button>

          <button
            onClick={() => {
              setActiveTab('products');
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'products'
                ? 'bg-[#FF2E93] text-white font-semibold shadow-[0_4px_16px_rgba(255,46,147,0.4)]'
                : 'text-[#666666] dark:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#222222] dark:hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <Package className="w-4 h-4 shrink-0" />
              <span>Products Catalog</span>
            </div>
            <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${
              activeTab === 'products' ? 'bg-white/20 text-white' : 'bg-black/[0.05] dark:bg-white/10 text-[#666666] dark:text-zinc-400'
            }`}>
              {products.length}
            </span>
          </button>

          <button
            onClick={() => {
              setActiveTab('orders');
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#FF2E93] text-white font-semibold shadow-[0_4px_16px_rgba(255,46,147,0.4)]'
                : 'text-[#666666] dark:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#222222] dark:hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>Orders & Surprises</span>
            </div>
            {pendingOrdersCount > 0 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-amber-500 text-white">
                {pendingOrdersCount}
              </span>
            )}
          </button>

          <button
            onClick={() => {
              setActiveTab('inquiries');
              setMobileSidebarOpen(false);
            }}
            className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
              activeTab === 'inquiries'
                ? 'bg-[#FF2E93] text-white font-semibold shadow-[0_4px_16px_rgba(255,46,147,0.4)]'
                : 'text-[#666666] dark:text-zinc-300 hover:bg-black/[0.04] dark:hover:bg-white/[0.06] hover:text-[#222222] dark:hover:text-white'
            }`}
          >
            <div className="flex items-center gap-3">
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Concierge Inquiries</span>
            </div>
            {unreadInquiriesCount > 0 && (
              <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[#FF2E93] text-white animate-pulse">
                {unreadInquiriesCount}
              </span>
            )}
          </button>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="p-4 border-t border-[#D9D9D9] dark:border-white/[0.08] space-y-2">
          <Link
            to="/"
            target="_blank"
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-4 h-4 text-[#FF2E93]" />
              <span>View Live Store</span>
            </span>
            <ChevronRight className="w-3.5 h-3.5 opacity-50" />
          </Link>

          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-medium text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] hover:bg-black/[0.03] dark:hover:bg-white/[0.05] transition-colors"
          >
            <span className="flex items-center gap-2">
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-400" />}
              <span>{theme === 'dark' ? 'Light Appearance' : 'Dark Appearance'}</span>
            </span>
          </button>

          {/* Admin User Info & Logout */}
          <div className="pt-2 border-t border-[#D9D9D9] dark:border-white/[0.08] flex items-center justify-between">
            <div className="min-w-0 pr-2">
              <p className="text-xs font-bold text-[#222222] dark:text-white truncate">
                {user?.name}
              </p>
              <p className="text-[10px] text-[#666666] dark:text-zinc-400 font-mono">
                Store Administrator
              </p>
            </div>
            <button
              onClick={() => {
                logout();
                navigate('/auth');
              }}
              title="Sign Out"
              className="p-2 rounded-xl text-rose-500 hover:bg-rose-500/10 transition-colors"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

      </aside>

      {/* ========================================================= */}
      {/* MAIN CONTENT AREA */}
      {/* ========================================================= */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
        <div className="max-w-7xl mx-auto space-y-6">

          {/* ===================================================== */}
          {/* TAB 1: OVERVIEW (DASHBOARD HOME) */}
          {/* ===================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-8">
              
              {/* Header Banner */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#D9D9D9] dark:border-white/[0.08]">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-semibold text-[#FF2E93] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Executive Atelier Control</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white">
                    Dashboard Overview
                  </h1>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setActiveTab('products');
                      handleOpenProductModal();
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm hover:brightness-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add New Gift</span>
                  </button>
                </div>
              </div>

              {/* 4 Minimalist KPI Stat Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                
                {/* Stat 1: Total Revenue */}
                <div className="p-5 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#666666] dark:text-zinc-400">
                      Total Revenue
                    </span>
                    <div className="w-9 h-9 rounded-2xl bg-[#FF2E93]/10 border border-[#FF2E93]/30 flex items-center justify-center text-[#FF2E93]">
                      <DollarSign className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-serif text-[#222222] dark:text-white">
                      {formatCurrency(totalRevenue)}
                    </h3>
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      <span>Islandwide VIP gifting demand</span>
                    </p>
                  </div>
                </div>

                {/* Stat 2: Total Orders */}
                <div className="p-5 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#666666] dark:text-zinc-400">
                      Total Orders
                    </span>
                    <div className="w-9 h-9 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-500">
                      <ShoppingBag className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-serif text-[#222222] dark:text-white">
                      {orders.length} Orders
                    </h3>
                    <p className="text-[11px] text-[#666666] dark:text-zinc-400 mt-1">
                      <strong className="text-amber-500">{pendingOrdersCount}</strong> awaiting confirmation
                    </p>
                  </div>
                </div>

                {/* Stat 3: Active Products */}
                <div className="p-5 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#666666] dark:text-zinc-400">
                      Active Catalog
                    </span>
                    <div className="w-9 h-9 rounded-2xl bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center text-indigo-500">
                      <Package className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-serif text-[#222222] dark:text-white">
                      {products.length} Items
                    </h3>
                    <p className="text-[11px] text-[#666666] dark:text-zinc-400 mt-1">
                      {romeoProductsCount} for Romeo • {julietProductsCount} for Juliet
                    </p>
                  </div>
                </div>

                {/* Stat 4: Concierge Messages */}
                <div className="p-5 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col justify-between">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs uppercase tracking-wider font-semibold text-[#666666] dark:text-zinc-400">
                      Inquiries
                    </span>
                    <div className="w-9 h-9 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-500">
                      <MessageCircle className="w-4 h-4" />
                    </div>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold font-serif text-[#222222] dark:text-white">
                      {inquiries.length} Inquiries
                    </h3>
                    <p className="text-[11px] text-[#666666] dark:text-zinc-400 mt-1">
                      <strong className="text-[#FF2E93]">{unreadInquiriesCount}</strong> unread requests
                    </p>
                  </div>
                </div>

              </div>

              {/* Recent Orders Section */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#D9D9D9] dark:border-white/[0.08]">
                  <div>
                    <h2 className="text-lg font-serif font-bold text-[#222222] dark:text-white">
                      Recent Romantic Orders
                    </h2>
                    <p className="text-xs text-[#666666] dark:text-zinc-400">
                      Direct islandwide customer order requests
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab('orders')}
                    className="text-xs font-semibold text-[#FF2E93] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>View All Orders ({orders.length})</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D9D9] dark:border-white/[0.08] text-[#666666] dark:text-zinc-400 uppercase tracking-wider text-[10px]">
                        <th className="py-3 px-3">Order #</th>
                        <th className="py-3 px-3">Recipient / Buyer</th>
                        <th className="py-3 px-3">Location</th>
                        <th className="py-3 px-3">Items</th>
                        <th className="py-3 px-3">Total Amount</th>
                        <th className="py-3 px-3">Status</th>
                        <th className="py-3 px-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9D9D9] dark:divide-white/[0.06]">
                      {orders.slice(0, 5).map((ord) => {
                        const statusStyle = STATUS_COLORS[ord.status as OrderStatus] || STATUS_COLORS.Pending;
                        return (
                          <tr key={ord.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors">
                            <td className="py-3.5 px-3 font-mono font-bold text-[#FF2E93]">
                              {ord.orderNumber}
                            </td>
                            <td className="py-3.5 px-3 font-medium text-[#222222] dark:text-white">
                              {ord.customer.fullName}
                            </td>
                            <td className="py-3.5 px-3 text-[#666666] dark:text-zinc-400">
                              {ord.customer.city}
                            </td>
                            <td className="py-3.5 px-3 text-[#666666] dark:text-zinc-400">
                              {ord.items.map((it) => it.product.name).join(', ')}
                            </td>
                            <td className="py-3.5 px-3 font-bold text-[#222222] dark:text-white">
                              {formatCurrency(ord.total)}
                            </td>
                            <td className="py-3.5 px-3">
                              <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${statusStyle.bg} ${statusStyle.text} ${statusStyle.border}`}>
                                {ord.status}
                              </span>
                            </td>
                            <td className="py-3.5 px-3 text-right">
                              <button
                                onClick={() => setSelectedOrder(ord)}
                                className="p-1.5 rounded-lg text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] hover:bg-[#FF2E93]/10 transition-colors"
                                title="View Order Details"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ===================================================== */}
          {/* TAB 2: PRODUCT MANAGEMENT (CRUD SYNCED WITH STOREFRONT) */}
          {/* ===================================================== */}
          {activeTab === 'products' && (
            <div className="space-y-6">
              
              {/* Top Controls */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#D9D9D9] dark:border-white/[0.08]">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white">
                    Catalog & Gift Management
                  </h1>
                  <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">
                    Add, edit, or remove products. Changes immediately update live on Romeo & Juliet collection pages.
                  </p>
                </div>

                <button
                  onClick={() => handleOpenProductModal()}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-xs uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm hover:brightness-105 active:scale-95 transition-all cursor-pointer shrink-0"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add New Gift</span>
                </button>
              </div>

              {/* Search & Filter Bar */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] dark:text-zinc-400" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search by title, SKU, or category..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                  />
                </div>

                <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                  {/* Collection Toggle */}
                  <div className="inline-flex rounded-xl p-1 bg-black/[0.04] dark:bg-white/[0.06] shrink-0">
                    {(['all', 'romeo', 'juliet'] as const).map((col) => (
                      <button
                        key={col}
                        onClick={() => {
                          setProductCollectionFilter(col);
                          setProductCategoryFilter('All');
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold capitalize transition-all cursor-pointer ${
                          productCollectionFilter === col
                            ? 'bg-[#FF2E93] text-white shadow-sm'
                            : 'text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white'
                        }`}
                      >
                        {col === 'all' ? 'All Collections' : col === 'romeo' ? 'For Romeo' : 'For Juliet'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Products Table */}
              <div className="rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D9D9] dark:border-white/[0.08] text-[#666666] dark:text-zinc-400 uppercase tracking-wider text-[10px] bg-black/[0.02] dark:bg-white/[0.02]">
                        <th className="py-3 px-4">Gift Item</th>
                        <th className="py-3 px-3">Collection</th>
                        <th className="py-3 px-3">Category</th>
                        <th className="py-3 px-3">Price (LKR)</th>
                        <th className="py-3 px-3">Stock Status</th>
                        <th className="py-3 px-3 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9D9D9] dark:divide-white/[0.06]">
                      {filteredAdminProducts.map((p) => (
                        <tr key={p.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors">
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-3">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#D9D9D9] dark:border-white/10"
                              />
                              <div className="min-w-0 max-w-xs sm:max-w-md">
                                <h4 className="font-semibold text-sm text-[#222222] dark:text-white truncate">
                                  {p.name}
                                </h4>
                                <p className="text-[11px] text-[#666666] dark:text-zinc-400 truncate">
                                  {p.subtitle}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                                p.collection === 'romeo'
                                  ? 'bg-zinc-200 dark:bg-white/10 text-zinc-800 dark:text-zinc-200'
                                  : 'bg-[#FF2E93]/15 text-[#FF2E93] border border-[#FF2E93]/30'
                              }`}
                            >
                              {p.collection === 'romeo' ? 'For Romeo' : 'For Juliet'}
                            </span>
                          </td>
                          <td className="py-3 px-3 text-[#666666] dark:text-zinc-300 font-medium">
                            {p.category}
                          </td>
                          <td className="py-3 px-3">
                            <span className="font-bold text-[#222222] dark:text-white">
                              {formatCurrency(p.price)}
                            </span>
                            {p.originalPrice && p.originalPrice > p.price && (
                              <span className="block text-[10px] text-zinc-400 line-through">
                                {formatCurrency(p.originalPrice)}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-3">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                p.stockStatus === 'out_of_stock'
                                  ? 'bg-rose-500/10 text-rose-500'
                                  : 'bg-emerald-500/10 text-emerald-500'
                              }`}
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${p.stockStatus === 'out_of_stock' ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                              <span>{p.stockStatus === 'out_of_stock' ? 'Out of Stock' : 'In Stock'}</span>
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right">
                            <div className="flex items-center justify-end gap-1">
                              <button
                                onClick={() => handleOpenProductModal(p)}
                                className="p-1.5 rounded-lg text-[#666666] dark:text-zinc-400 hover:text-[#FF2E93] hover:bg-[#FF2E93]/10 transition-colors"
                                title="Edit Gift"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => setDeletingProduct(p)}
                                className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 transition-colors"
                                title="Delete Gift"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="p-3 text-center text-xs text-[#666666] dark:text-zinc-400 border-t border-[#D9D9D9] dark:border-white/[0.08]">
                  Showing {filteredAdminProducts.length} of {products.length} products
                </div>
              </div>

            </div>
          )}

          {/* ===================================================== */}
          {/* TAB 3: ORDER MANAGEMENT */}
          {/* ===================================================== */}
          {activeTab === 'orders' && (
            <div className="space-y-6">
              
              {/* Top Title */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#D9D9D9] dark:border-white/[0.08]">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white">
                    Order Requests & Surprises
                  </h1>
                  <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">
                    Manage Sri Lankan romantic deliveries, view handwritten notes, and update live fulfillment statuses.
                  </p>
                </div>
              </div>

              {/* Order Filter Strip */}
              <div className="p-4 rounded-2xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#666666] dark:text-zinc-400" />
                  <input
                    type="text"
                    value={orderSearch}
                    onChange={(e) => setOrderSearch(e.target.value)}
                    placeholder="Search by order #, recipient name, city, or phone..."
                    className="w-full pl-9 pr-4 py-2 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                  />
                </div>

                <div className="flex items-center gap-1.5 overflow-x-auto">
                  {['All', 'Pending', 'Gift Wrapping', 'Out for Delivery', 'Delivered'].map((status) => (
                    <button
                      key={status}
                      onClick={() => setOrderStatusFilter(status)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                        orderStatusFilter === status
                          ? 'bg-[#FF2E93] text-white shadow-sm'
                          : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              </div>

              {/* Orders Table */}
              <div className="rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D9D9] dark:border-white/[0.08] text-[#666666] dark:text-zinc-400 uppercase tracking-wider text-[10px] bg-black/[0.02] dark:bg-white/[0.02]">
                        <th className="py-3 px-4">Order #</th>
                        <th className="py-3 px-3">Date</th>
                        <th className="py-3 px-3">Customer</th>
                        <th className="py-3 px-3">Destination</th>
                        <th className="py-3 px-3">Items Summary</th>
                        <th className="py-3 px-3">Total (LKR)</th>
                        <th className="py-3 px-3">Live Status</th>
                        <th className="py-3 px-4 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D9D9D9] dark:divide-white/[0.06]">
                      {filteredOrders.map((ord) => {
                        return (
                          <tr key={ord.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.03] transition-colors">
                            <td className="py-3.5 px-4 font-mono font-bold text-[#FF2E93]">
                              {ord.orderNumber}
                            </td>
                            <td className="py-3.5 px-3 text-[#666666] dark:text-zinc-400 whitespace-nowrap">
                              {new Date(ord.createdAt).toLocaleDateString()}
                            </td>
                            <td className="py-3.5 px-3">
                              <span className="font-semibold text-[#222222] dark:text-white block">
                                {ord.customer.fullName}
                              </span>
                              <span className="text-[10px] text-[#666666] dark:text-zinc-400">
                                {ord.customer.phone}
                              </span>
                            </td>
                            <td className="py-3.5 px-3 text-[#666666] dark:text-zinc-300">
                              {ord.customer.city}
                            </td>
                            <td className="py-3.5 px-3 text-[#666666] dark:text-zinc-400 max-w-xs truncate">
                              {ord.items.map((it) => `${it.product.name} (x${it.quantity})`).join(', ')}
                            </td>
                            <td className="py-3.5 px-3 font-bold text-[#222222] dark:text-white">
                              {formatCurrency(ord.total)}
                            </td>
                            <td className="py-3.5 px-3">
                              {/* Direct Status Selector */}
                              <select
                                value={ord.status}
                                onChange={(e) => {
                                  updateOrderStatus(ord.id, e.target.value as OrderStatus);
                                  showToast(`Order ${ord.orderNumber} status updated to ${e.target.value}`, 'success');
                                }}
                                className="py-1 px-2.5 rounded-xl text-xs font-semibold bg-black/[0.04] dark:bg-white/[0.08] border border-[#D9D9D9] dark:border-white/10 text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40 cursor-pointer"
                              >
                                <option value="Pending" className="dark:bg-[#121217]">Pending</option>
                                <option value="Gift Wrapping" className="dark:bg-[#121217]">Gift Wrapping</option>
                                <option value="Out for Delivery" className="dark:bg-[#121217]">Out for Delivery</option>
                                <option value="Delivered" className="dark:bg-[#121217]">Delivered</option>
                              </select>
                            </td>
                            <td className="py-3.5 px-4 text-right">
                              <button
                                onClick={() => setSelectedOrder(ord)}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FF2E93]/10 text-[#FF2E93] hover:bg-[#FF2E93] hover:text-white transition-all text-xs font-medium cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" />
                                <span>Inspect</span>
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* ===================================================== */}
          {/* TAB 4: CONCIERGE INQUIRIES */}
          {/* ===================================================== */}
          {activeTab === 'inquiries' && (
            <div className="space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-2 border-b border-[#D9D9D9] dark:border-white/[0.08]">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[#222222] dark:text-white">
                    Concierge Inquiries
                  </h1>
                  <p className="text-xs text-[#666666] dark:text-zinc-400 mt-1">
                    Direct inquiries and bespoke hamper requests received from the Contact Us page.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {(['all', 'Unread', 'Resolved'] as const).map((st) => (
                    <button
                      key={st}
                      onClick={() => setInquiryFilter(st)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold capitalize transition-all cursor-pointer ${
                        inquiryFilter === st
                          ? 'bg-[#FF2E93] text-white shadow-sm'
                          : 'bg-black/[0.04] dark:bg-white/[0.06] text-[#666666] dark:text-zinc-400'
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              {/* Inquiries Grid / Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredInquiries.map((inq) => (
                  <div
                    key={inq.id}
                    className="p-5 rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/[0.08] shadow-sm flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full ${
                          inq.status === 'Unread'
                            ? 'bg-[#FF2E93]/15 text-[#FF2E93] border border-[#FF2E93]/30'
                            : 'bg-emerald-500/10 text-emerald-500'
                        }`}>
                          {inq.status}
                        </span>
                        <span className="text-[10px] text-[#666666] dark:text-zinc-400">
                          {new Date(inq.createdAt).toLocaleString()}
                        </span>
                      </div>

                      <h3 className="font-serif font-bold text-base text-[#222222] dark:text-white">
                        {inq.subject}
                      </h3>
                      <p className="text-xs text-[#666666] dark:text-zinc-300 font-medium mt-0.5">
                        From: <span className="text-[#222222] dark:text-white font-semibold">{inq.name}</span> ({inq.email})
                      </p>

                      <p className="text-xs text-[#666666] dark:text-zinc-400 mt-3 line-clamp-3 leading-relaxed bg-black/[0.02] dark:bg-white/[0.03] p-3 rounded-xl border border-[#D9D9D9]/50 dark:border-white/5">
                        "{inq.message}"
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-[#D9D9D9] dark:border-white/[0.06]">
                      <button
                        onClick={() => {
                          const newStatus = inq.status === 'Unread' ? 'Resolved' : 'Unread';
                          updateInquiryStatus(inq.id, newStatus);
                          showToast(`Inquiry marked as ${newStatus}`, 'info');
                        }}
                        className="text-xs font-semibold text-[#FF2E93] hover:underline cursor-pointer"
                      >
                        Mark as {inq.status === 'Unread' ? 'Resolved' : 'Unread'}
                      </button>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => setViewingInquiry(inq)}
                          className="px-3 py-1.5 rounded-lg text-xs font-medium bg-black/[0.04] dark:bg-white/[0.06] text-[#222222] dark:text-white hover:text-[#FF2E93]"
                        >
                          View Full Message
                        </button>
                        <button
                          onClick={() => {
                            deleteInquiry(inq.id);
                            showToast('Inquiry deleted.', 'info');
                          }}
                          className="p-1.5 text-rose-500 hover:bg-rose-500/10 rounded-lg"
                          title="Delete Inquiry"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

        </div>
      </main>

      {/* ========================================================= */}
      {/* MODAL 1: ADD / EDIT PRODUCT */}
      {/* ========================================================= */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/10 shadow-2xl p-6 sm:p-8 my-6 relative"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] dark:border-white/10">
                <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white">
                  {editingProduct ? 'Edit Catalog Gift' : 'Add New Romantic Gift'}
                </h3>
                <button
                  onClick={() => setIsProductModalOpen(false)}
                  className="p-1 rounded-xl text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="py-4 space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                    Product Title *
                  </label>
                  <input
                    type="text"
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. Astral Chronograph Luxury Watch"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs sm:text-sm text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                      Target Collection *
                    </label>
                    <select
                      value={formCollection}
                      onChange={(e) => {
                        const col = e.target.value as CollectionType;
                        setFormCollection(col);
                        setFormCategory(col === 'romeo' ? 'Fashion & Clothing' : 'Dresses & Fashion');
                      }}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs sm:text-sm text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                    >
                      <option value="romeo" className="dark:bg-[#121217]">For Your Romeo (Men)</option>
                      <option value="juliet" className="dark:bg-[#121217]">For Your Juliet (Women)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                      Category *
                    </label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs sm:text-sm text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                    >
                      {(formCollection === 'romeo' ? ROMEO_CATEGORIES : JULIET_CATEGORIES).filter((c) => c !== 'All').map((cat) => (
                        <option key={cat} value={cat} className="dark:bg-[#121217]">
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                      Price in LKR *
                    </label>
                    <input
                      type="number"
                      value={formPrice}
                      onChange={(e) => setFormPrice(Number(e.target.value))}
                      placeholder="e.g. 18500"
                      min={500}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs sm:text-sm text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                      Original Price (Optional)
                    </label>
                    <input
                      type="number"
                      value={formOriginalPrice || ''}
                      onChange={(e) => setFormOriginalPrice(Number(e.target.value))}
                      placeholder="e.g. 22000 (shown crossed-out)"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs sm:text-sm text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                    />
                  </div>
                </div>

                {/* Multi-Image & Local Device Upload Manager */}
                <div className="space-y-3 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                      Product Images & Gallery ({formGallery.length})
                    </label>
                    <span className="text-[11px] text-[#666666] dark:text-zinc-500 font-light">
                      First image is Primary Hero Shot
                    </span>
                  </div>

                  {/* Visual Gallery Grid */}
                  {formGallery.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3 p-3 rounded-2xl bg-black/[0.03] dark:bg-white/[0.03] border border-[#D9D9D9] dark:border-white/10 max-h-56 overflow-y-auto">
                      {formGallery.map((imgUrl, idx) => (
                        <div
                          key={idx}
                          className="group relative aspect-square rounded-xl overflow-hidden border border-[#D9D9D9] dark:border-white/10 bg-black/5 dark:bg-white/5"
                        >
                          <img
                            src={imgUrl}
                            alt={`Product preview ${idx + 1}`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src =
                                'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1000&q=80';
                            }}
                          />

                          {/* Primary Image Indicator Badge / Action */}
                          {idx === 0 ? (
                            <span className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#FF2E93] text-white shadow-sm flex items-center gap-1">
                              <Star className="w-2.5 h-2.5 fill-white" />
                              <span>Main</span>
                            </span>
                          ) : (
                            <button
                              type="button"
                              onClick={() => handleSetPrimaryImage(idx)}
                              className="absolute top-1.5 left-1.5 px-2 py-0.5 rounded-md text-[10px] font-semibold uppercase tracking-wider bg-black/75 hover:bg-[#FF2E93] text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                              title="Set as Main Product Image"
                            >
                              Set Main
                            </button>
                          )}

                          {/* Delete / Remove Action */}
                          <button
                            type="button"
                            onClick={() => handleRemoveGalleryImage(idx)}
                            className="absolute top-1.5 right-1.5 p-1 rounded-md bg-black/75 hover:bg-rose-600 text-white opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                            title="Remove image from gallery"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Dual Upload Mode: Local Device File Picker & External Image URL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {/* 1. Upload from Local Device (Drag & Drop / Multi-File Picker) */}
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                          handleLocalImageFiles(e.dataTransfer.files);
                        }
                      }}
                      className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-[#D9D9D9] dark:border-white/15 hover:border-[#FF2E93] dark:hover:border-[#FF2E93] bg-black/[0.02] dark:bg-white/[0.02] hover:bg-[#FF2E93]/5 cursor-pointer transition-all text-center group"
                    >
                      <input
                        ref={fileInputRef}
                        type="file"
                        accept="image/*"
                        multiple
                        onChange={(e) => {
                          if (e.target.files && e.target.files.length > 0) {
                            handleLocalImageFiles(e.target.files);
                          }
                        }}
                        className="hidden"
                      />
                      <Upload className="w-6 h-6 text-[#666666] dark:text-zinc-400 group-hover:text-[#FF2E93] group-hover:-translate-y-0.5 transition-all mb-1" />
                      <span className="text-xs font-semibold text-[#222222] dark:text-white group-hover:text-[#FF2E93]">
                        {isUploadingImage ? 'Optimizing Images...' : 'Upload from Local Device'}
                      </span>
                      <span className="text-[10px] text-[#666666] dark:text-zinc-400 mt-0.5">
                        Select multiple local photos or drag & drop
                      </span>
                    </div>

                    {/* 2. Add via Web URL */}
                    <div className="flex flex-col justify-between p-3.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-[#D9D9D9] dark:border-white/10">
                      <span className="text-xs font-semibold text-[#666666] dark:text-zinc-400 mb-1">
                        Or Add from Web URL
                      </span>
                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          value={newImageUrl}
                          onChange={(e) => setNewImageUrl(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              handleAddImageUrl();
                            }
                          }}
                          placeholder="https://images.unsplash..."
                          className="flex-1 px-3 py-2 rounded-xl bg-white dark:bg-black/30 border border-[#D9D9D9] dark:border-white/10 text-xs text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                        />
                        <button
                          type="button"
                          onClick={handleAddImageUrl}
                          className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#222222] dark:bg-white text-white dark:text-[#222222] hover:bg-[#FF2E93] dark:hover:bg-[#FF2E93] dark:hover:text-white transition-colors cursor-pointer shrink-0"
                        >
                          Add
                        </button>
                      </div>
                      <span className="text-[10px] text-[#666666] dark:text-zinc-500 mt-1">
                        Supports Unsplash, CDN links, and direct URLs
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-[#666666] dark:text-zinc-400 mb-1">
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={formDescription}
                    onChange={(e) => setFormDescription(e.target.value)}
                    placeholder="A tailored description of materials, romantic appeal, and presentation..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 text-xs sm:text-sm text-[#222222] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FF2E93]/40"
                  />
                </div>

                <div className="flex items-center gap-6 pt-2">
                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#222222] dark:text-white">
                    <input
                      type="checkbox"
                      checked={formInStock}
                      onChange={(e) => setFormInStock(e.target.checked)}
                      className="w-4 h-4 rounded text-[#FF2E93] focus:ring-[#FF2E93]"
                    />
                    <span>Available In Stock</span>
                  </label>

                  <label className="flex items-center gap-2 cursor-pointer text-xs font-semibold text-[#222222] dark:text-white">
                    <input
                      type="checkbox"
                      checked={formSpecialOffer}
                      onChange={(e) => setFormSpecialOffer(e.target.checked)}
                      className="w-4 h-4 rounded text-[#FF2E93] focus:ring-[#FF2E93]"
                    />
                    <span>Highlight as Special Offer</span>
                  </label>
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#D9D9D9] dark:border-white/10">
                  <button
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="px-4 py-2.5 rounded-xl text-xs font-semibold text-[#666666] dark:text-zinc-400 hover:text-[#222222] dark:hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm cursor-pointer"
                  >
                    {editingProduct ? 'Save Changes' : 'Publish Gift'}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* MODAL 2: DELETE CONFIRMATION */}
      {/* ========================================================= */}
      <AnimatePresence>
        {deletingProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/10 p-6 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mx-auto mb-4">
                <Trash2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white">
                Delete "{deletingProduct.name}"?
              </h3>
              <p className="text-xs text-[#666666] dark:text-zinc-400 mt-2 mb-6">
                This item will be immediately removed from the catalog and will no longer appear on live shop pages.
              </p>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => setDeletingProduct(null)}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-[#666666] dark:text-zinc-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider bg-rose-600 text-white shadow-md hover:bg-rose-700 cursor-pointer"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* MODAL 3: ORDER DETAIL & HANDWRITTEN NOTE INSPECTION */}
      {/* ========================================================= */}
      <AnimatePresence>
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/10 shadow-2xl p-6 sm:p-8 my-8 relative overflow-hidden"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] dark:border-white/10">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#FF2E93]">
                    Order Request Inspection
                  </span>
                  <h3 className="text-2xl font-serif font-bold text-[#222222] dark:text-white flex items-center gap-2">
                    <span>{selectedOrder.orderNumber}</span>
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedOrder(null)}
                  className="p-1.5 rounded-xl text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-5 space-y-6">
                
                {/* Status Bar */}
                <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.04] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] uppercase font-semibold text-[#666666] dark:text-zinc-400">
                      Current Fulfillment Stage
                    </span>
                    <p className="text-sm font-bold text-[#222222] dark:text-white">
                      {selectedOrder.status}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-[#666666] dark:text-zinc-400">Update to:</span>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => {
                        const newSt = e.target.value as OrderStatus;
                        updateOrderStatus(selectedOrder.id, newSt);
                        setSelectedOrder({ ...selectedOrder, status: newSt });
                        showToast(`Status updated to ${newSt}`, 'success');
                      }}
                      className="py-1.5 px-3 rounded-xl text-xs font-semibold bg-white dark:bg-[#1c1c24] border border-[#D9D9D9] dark:border-white/10 text-[#222222] dark:text-white cursor-pointer focus:ring-2 focus:ring-[#FF2E93]/40"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Gift Wrapping">Gift Wrapping</option>
                      <option value="Out for Delivery">Out for Delivery</option>
                      <option value="Delivered">Delivered</option>
                    </select>
                  </div>
                </div>

                {/* Recipient / Customer Details */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-[#D9D9D9] dark:border-white/5 space-y-1.5">
                    <h4 className="font-bold text-[#222222] dark:text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5 text-[#FF2E93]">
                      <User className="w-3.5 h-3.5" />
                      <span>Customer Details</span>
                    </h4>
                    <p className="font-semibold text-sm text-[#222222] dark:text-white">{selectedOrder.customer.fullName}</p>
                    <p className="text-[#666666] dark:text-zinc-400 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#FF2E93]" />
                      <span>{selectedOrder.customer.phone}</span>
                    </p>
                    <p className="text-[#666666] dark:text-zinc-400 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#FF2E93]" />
                      <span>{selectedOrder.customer.email}</span>
                    </p>
                  </div>

                  <div className="p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-[#D9D9D9] dark:border-white/5 space-y-1.5">
                    <h4 className="font-bold text-[#222222] dark:text-white uppercase tracking-wider text-[11px] flex items-center gap-1.5 text-[#FF2E93]">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Delivery Address (Sri Lanka)</span>
                    </h4>
                    <p className="font-semibold text-[#222222] dark:text-white">{selectedOrder.customer.address}</p>
                    <p className="text-[#666666] dark:text-zinc-400">{selectedOrder.customer.city} {selectedOrder.customer.postalCode ? `(${selectedOrder.customer.postalCode})` : ''}</p>
                    {selectedOrder.customer.notes && (
                      <p className="text-amber-600 dark:text-amber-400 text-[11px] italic pt-1 border-t border-[#D9D9D9] dark:border-white/5">
                        Instructions: {selectedOrder.customer.notes}
                      </p>
                    )}
                  </div>
                </div>

                {/* Ordered Items List */}
                <div className="space-y-2">
                  <h4 className="font-bold text-xs uppercase tracking-wider text-[#666666] dark:text-zinc-400">
                    Curated Items Included
                  </h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedOrder.items.map((it, idx) => (
                      <div key={idx} className="flex items-center justify-between p-3 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-[#D9D9D9] dark:border-white/5 text-xs">
                        <div className="flex items-center gap-3">
                          <img
                            src={it.product.image}
                            alt={it.product.name}
                            className="w-10 h-10 rounded-xl object-cover"
                          />
                          <div>
                            <span className="font-semibold text-[#222222] dark:text-white block">
                              {it.product.name}
                            </span>
                            <span className="text-[#666666] dark:text-zinc-400 text-[11px]">
                              Qty: {it.quantity} {Object.entries(it.selectedVariants).map(([k, v]) => `• ${k}: ${v}`).join(' ')}
                            </span>
                          </div>
                        </div>
                        <span className="font-bold text-[#222222] dark:text-white">
                          {formatCurrency(it.product.price * it.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Custom Handwritten Love Note Preview */}
                {selectedOrder.customer.giftMessage && (
                  <div className="space-y-2">
                    <h4 className="font-bold text-xs uppercase tracking-wider text-[#FF2E93] flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5 fill-[#FF2E93]" />
                      <span>Handwritten Cotton Calligraphy Note Preview</span>
                    </h4>
                    <div className="p-6 rounded-2xl bg-[#FFFDF9] dark:bg-[#1a1815] border-2 border-dashed border-[#FF2E93]/30 shadow-inner relative">
                      <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#FF2E93]/20 border border-[#FF2E93] flex items-center justify-center text-[10px] text-[#FF2E93] font-serif font-bold">
                        R&J
                      </div>
                      <p className="font-serif italic text-base sm:text-lg text-[#332a24] dark:text-[#f3ede6] leading-relaxed">
                        "{selectedOrder.customer.giftMessage}"
                      </p>
                      <p className="text-[10px] uppercase tracking-widest text-[#8c786a] dark:text-[#a19385] mt-3">
                        Transcribed with black ink on 300 GSM cotton cardstock • Wax Emblem Sealed
                      </p>
                    </div>
                  </div>
                )}

                {/* Total Row */}
                <div className="flex items-center justify-between pt-4 border-t border-[#D9D9D9] dark:border-white/10 text-sm font-bold text-[#222222] dark:text-white">
                  <span>Grand Total (Cash / Transfer on Arrival):</span>
                  <span className="text-xl text-[#FF2E93]">{formatCurrency(selectedOrder.total)}</span>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================= */}
      {/* MODAL 4: FULL INQUIRY VIEW */}
      {/* ========================================================= */}
      <AnimatePresence>
        {viewingInquiry && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg rounded-3xl bg-white dark:bg-[#121217] border border-[#D9D9D9] dark:border-white/10 shadow-2xl p-6 sm:p-8"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#D9D9D9] dark:border-white/10">
                <h3 className="text-xl font-serif font-bold text-[#222222] dark:text-white">
                  {viewingInquiry.subject}
                </h3>
                <button
                  onClick={() => setViewingInquiry(null)}
                  className="p-1 rounded-xl text-[#666666] hover:text-[#222222] dark:text-zinc-400 dark:hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="py-5 space-y-4 text-xs">
                <div>
                  <span className="text-[#666666] dark:text-zinc-400">From Client:</span>
                  <p className="text-sm font-semibold text-[#222222] dark:text-white">
                    {viewingInquiry.name} ({viewingInquiry.email})
                  </p>
                  <p className="text-[10px] text-[#666666] dark:text-zinc-500">
                    Received: {new Date(viewingInquiry.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-black/[0.03] dark:bg-white/[0.05] border border-[#D9D9D9] dark:border-white/10 space-y-2">
                  <span className="font-semibold text-[#FF2E93] text-[11px] uppercase tracking-wider">
                    Message Content:
                  </span>
                  <p className="text-sm text-[#222222] dark:text-zinc-200 leading-relaxed whitespace-pre-wrap">
                    {viewingInquiry.message}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#D9D9D9] dark:border-white/10">
                  <button
                    onClick={() => {
                      updateInquiryStatus(viewingInquiry.id, viewingInquiry.status === 'Unread' ? 'Resolved' : 'Unread');
                      setViewingInquiry(null);
                      showToast('Inquiry status updated.', 'info');
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-[#FF2E93]/10 text-[#FF2E93] hover:bg-[#FF2E93] hover:text-white transition-colors"
                  >
                    Mark as {viewingInquiry.status === 'Unread' ? 'Resolved' : 'Unread'}
                  </button>

                  <a
                    href={`mailto:${viewingInquiry.email}?subject=Re: Romeo %26 Juliet Atelier - ${encodeURIComponent(viewingInquiry.subject)}`}
                    className="px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-[#FF2E93] to-[#FF4FA3] text-white shadow-neon-pink-sm"
                  >
                    Reply via Email
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
