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
