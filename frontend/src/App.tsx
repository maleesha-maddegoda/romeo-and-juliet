import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { WishlistProvider } from './context/WishlistContext';
import { CartProvider, useCart } from './context/CartContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ProductProvider } from './context/ProductContext';
import { StoreDataProvider } from './context/StoreDataContext';
import { ToastProvider } from './components/Toast';
import { NeonParticles } from './components/NeonParticles';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchOverlay } from './components/SearchOverlay';
import { QuickViewModal } from './components/QuickViewModal';
import { QuickOrderModal } from './components/QuickOrderModal';
import { MiniCartDrawer } from './components/MiniCartDrawer';
import { AnimatedPage } from './components/AnimatedPage';

// Pages
import { HomePage } from './pages/HomePage';
import { RomeoPage } from './pages/RomeoPage';
import { JulietPage } from './pages/JulietPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { WishlistPage } from './pages/WishlistPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import { AuthPage } from './pages/AuthPage';
import { AdminPage } from './pages/AdminPage';
import { sanitizeRedirectPath } from './utils/format';
import { Product } from './types';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
};

const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    const redirectParam = location.pathname !== '/' ? `?redirect=${encodeURIComponent(location.pathname)}` : '';
    return <Navigate to={`/auth${redirectParam}`} replace />;
  }

  return <>{children}</>;
};

const MainLayout: React.FC = () => {
  const location = useLocation();
  const { isAuthenticated, isAdmin } = useAuth();
  const authRedirectParam = new URLSearchParams(location.search).get('redirect');
  const safeRedirect = sanitizeRedirectPath(authRedirectParam, '/');
  const authenticatedHome = isAdmin ? '/admin' : safeRedirect;
  const isAdminRoute = location.pathname.startsWith('/admin');
  const isAuthRoute = location.pathname === '/auth' || location.pathname === '/login';
  const showChrome = !isAdminRoute && !isAuthRoute && isAuthenticated;
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [isCartCheckoutOpen, setIsCartCheckoutOpen] = useState(false);

  const { quickOrderProduct, setQuickOrderProduct, isCartOpen, setIsCartOpen } = useCart();

  const handleOpenBuyNow = (
    product: Product,
    quantity: number = 1,
    variants: { [key: string]: string } = {}
  ) => {
    // If no variants passed, preselect first
    const resolvedVariants = { ...variants };
    if (product.variants && Object.keys(resolvedVariants).length === 0) {
      product.variants.forEach((v) => {
        resolvedVariants[v.name] = v.options[0];
      });
    }

    setQuickOrderProduct({
      product,
      quantity,
      selectedVariants: resolvedVariants,
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between relative selection:bg-[#FF2E93] selection:text-white bg-white dark:bg-[#050505] text-[#222222] dark:text-white transition-colors duration-200">
      {/* Background Neon Floating Particles */}
      {!isAdminRoute && <NeonParticles />}

      {/* Sticky Blurred Luxury Header (Hidden in Admin Dashboard) */}
      {!isAdminRoute && <Navbar onOpenSearch={() => setIsSearchOpen(true)} />}

      {/* Main Routes View */}
      <main className="flex-1 relative z-[2]">
        <ScrollToTop />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <HomePage
                    onQuickView={(p) => setQuickViewProduct(p)}
                    onBuyNow={(p) => handleOpenBuyNow(p)}
                  />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/for-your-romeo"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="romeo">
                  <RomeoPage
                    onQuickView={(p) => setQuickViewProduct(p)}
                    onBuyNow={(p) => handleOpenBuyNow(p)}
                  />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/for-your-juliet"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="juliet">
                  <JulietPage
                    onQuickView={(p) => setQuickViewProduct(p)}
                    onBuyNow={(p) => handleOpenBuyNow(p)}
                  />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/product/:slug"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <ProductDetailPage
                    onQuickView={(p) => setQuickViewProduct(p)}
                    onBuyNow={(p, qty, vars) => handleOpenBuyNow(p, qty, vars)}
                  />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cart"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <CartPage onProceedToCheckout={() => setIsCartCheckoutOpen(true)} />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <WishlistPage
                    onQuickView={(p) => setQuickViewProduct(p)}
                    onBuyNow={(p) => handleOpenBuyNow(p)}
                  />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/about"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <AboutPage />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/contact"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <ContactPage />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/privacy-policy"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <PrivacyPolicyPage />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/terms"
            element={
              <ProtectedRoute>
                <AnimatedPage variant="default">
                  <TermsPage />
                </AnimatedPage>
              </ProtectedRoute>
            }
          />
          <Route
            path="/auth"
            element={
              isAuthenticated ? (
                <Navigate to={authenticatedHome} replace />
              ) : (
                <AnimatedPage variant="default">
                  <AuthPage />
                </AnimatedPage>
              )
            }
          />
          <Route path="/login" element={<Navigate to="/auth" replace />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />
          <Route
            path="*"
            element={<Navigate to={isAuthenticated ? (isAdmin ? '/admin' : '/') : '/auth'} replace />}
          />
        </Routes>
      </main>

      {/* Consistent Luxury Multi-Column Footer (Hidden in Admin Dashboard and Auth Screen) */}
      {showChrome && <Footer />}

      {/* Mini Cart Drawer from Right */}
      {isAuthenticated && (
        <MiniCartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          onCheckout={() => setIsCartCheckoutOpen(true)}
        />
      )}

      {/* Modals & Overlays */}
      {isAuthenticated && (
        <>
          <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

          <QuickViewModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            onBuyNow={(p, qty, vars) => handleOpenBuyNow(p, qty, vars)}
          />

          {quickOrderProduct && (
            <QuickOrderModal
              orderData={quickOrderProduct}
              onClose={() => setQuickOrderProduct(null)}
            />
          )}

          {isCartCheckoutOpen && (
            <QuickOrderModal
              isCartCheckout={true}
              onClose={() => setIsCartCheckoutOpen(false)}
            />
          )}
        </>
      )}

      {/* Full Cart Quick Order Modal */}
      {isCartCheckoutOpen && (
        <QuickOrderModal
          isCartCheckout={true}
          onClose={() => setIsCartCheckoutOpen(false)}
        />
      )}
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <WishlistProvider>
        <CartProvider>
          <AuthProvider>
            <ProductProvider>
              <StoreDataProvider>
                <ToastProvider>
                  <BrowserRouter>
                    <MainLayout />
                  </BrowserRouter>
                </ToastProvider>
              </StoreDataProvider>
            </ProductProvider>
          </AuthProvider>
        </CartProvider>
      </WishlistProvider>
    </ThemeProvider>
  );
};

export default App;
