export const formatCurrency = (amount: number, currency: string = 'LKR'): string => {
  return `${currency} ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`;
};

export const generateOrderNumber = (): string => {
  const timestamp = Date.now().toString().slice(-4);
  const randomStr = Math.floor(1000 + Math.random() * 9000);
  return `RJ-${timestamp}-${randomStr}`;
};

export const calculateDiscountPercent = (price: number, originalPrice?: number): number => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

/**
 * Validates ?redirect= targets so only safe internal relative paths are allowed.
 * Prevents open-redirect payloads such as //evil.com, https://evil.com, or /\evil.com.
 */
export const sanitizeRedirectPath = (raw: string | null, fallback: string = '/'): string => {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  if (
    !trimmed.startsWith('/') ||
    trimmed.startsWith('//') ||
    trimmed.startsWith('/\\') ||
    trimmed.includes('://')
  ) {
    return fallback;
  }
  if (trimmed === '/auth' || trimmed === '/login' || trimmed.startsWith('/auth?') || trimmed.startsWith('/login?')) {
    return fallback;
  }
  return trimmed;
};
