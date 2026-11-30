import React, { createContext, useContext, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Heart, ShoppingBag, X, AlertCircle, Sparkles } from 'lucide-react';

export interface ToastItem {
  id: string;
  type: 'cart' | 'wishlist' | 'success' | 'info' | 'alert';
  title: string;
  message?: string;
}

interface ToastContextType {
  showToast: (
    toastOrTitle: Omit<ToastItem, 'id'> | string,
    type?: 'cart' | 'wishlist' | 'success' | 'info' | 'alert'
  ) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (
    toastOrTitle: Omit<ToastItem, 'id'> | string,
    type: 'cart' | 'wishlist' | 'success' | 'info' | 'alert' = 'success'
  ) => {
    const id = Math.random().toString(36).substring(2, 9);
    const resolvedToast: ToastItem =
      typeof toastOrTitle === 'string'
        ? { id, title: toastOrTitle, type }
        : { ...toastOrTitle, id };

    setToasts((prev) => [...prev, resolvedToast]);

    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3800);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast Container: Top-Right on Desktop, Top-Center on Mobile */}
      <div className="fixed top-20 right-4 sm:right-6 z-50 flex flex-col gap-2.5 max-w-sm w-[calc(100%-2rem)] sm:w-80 pointer-events-none">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, x: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="pointer-events-auto relative overflow-hidden flex flex-col p-3.5 rounded-2xl bg-[#0f0f14]/95 dark:bg-[#0f0f14]/95 text-white border border-[#FF1493]/35 shadow-2xl backdrop-blur-xl shadow-[#FF1493]/20"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="w-8 h-8 rounded-full bg-[#FF1493]/15 border border-[#FF1493]/40 flex items-center justify-center text-[#FF1493] shrink-0 shadow-[0_0_10px_rgba(255,20,147,0.3)]">
                    {toast.type === 'wishlist' && <Heart className="w-4 h-4 fill-[#FF1493]" />}
                    {toast.type === 'cart' && <ShoppingBag className="w-4 h-4" />}
                    {toast.type === 'success' && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    {toast.type === 'alert' && <AlertCircle className="w-4 h-4 text-amber-400" />}
                    {toast.type === 'info' && <Sparkles className="w-4 h-4 text-[#FF1493]" />}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-xs font-semibold tracking-wide text-white truncate">
                      {toast.title}
                    </h4>
                    {toast.message && (
                      <p className="text-[11px] text-zinc-300 mt-0.5 line-clamp-1 font-light">
                        {toast.message}
                      </p>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => removeToast(toast.id)}
                  className="text-zinc-400 hover:text-white p-1 ml-2 transition-colors shrink-0"
                  aria-label="Dismiss notification"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Progress Bar Indicator */}
              <motion.div
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 3.8, ease: 'linear' }}
                className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#FF1493] to-[#FF4FA3]"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextType => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
