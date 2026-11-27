export type Currency = "MN" | "USD";

interface ProductPricing {
  price: number;
  price_usd?: number | null;
  published_currency?: string;
}

export const getPublishedPrice = (product: ProductPricing): { price: number; currency: Currency } => {
  if (product.published_currency === "USD") {
    if (product.price_usd == null) throw new Error("Falta el precio en USD");
    return { price: Number(product.price_usd), currency: "USD" };
  }
  return { price: Number(product.price), currency: "MN" };
};

export const formatPrice = (price: number, currency: Currency) =>
  `$${price.toFixed(2)} ${currency}`;

export interface PricedItem {
  price: number;
  currency: Currency;
  quantity: number;
}

export const getCurrencyTotals = (items: PricedItem[]): Partial<Record<Currency, number>> => {
  const cents: Partial<Record<Currency, number>> = {};
  for (const item of items) {
    cents[item.currency] = (cents[item.currency] ?? 0) + Math.round(item.price * 100) * item.quantity;
  }
  return Object.fromEntries(Object.entries(cents).map(([currency, total]) => [currency, total / 100]));
};

export const buildWhatsAppOrder = (items: (PricedItem & { name: string; description?: string })[]) => {
  let message = "🛒 *Mi Pedido - Lunail*\n\n";
  for (const item of items) {
    message += `• *${item.name}*\n`;
    if (item.description) message += `  ${item.description}\n`;
    message += `  x${item.quantity} - ${formatPrice(Math.round(item.price * 100) * item.quantity / 100, item.currency)}\n\n`;
  }
  for (const [currency, total] of Object.entries(getCurrencyTotals(items))) {
    message += `💰 *Total ${currency}: ${formatPrice(total, currency as Currency)}*\n`;
  }
  return message + "\n¡Hola! Me gustaría realizar este pedido.";
};
export interface DualPrice {
  price: number;
  priceUsd: number | null;
}

export const getDualPrice = (product: ProductPricing): DualPrice => ({
  price: Number(product.price),
  priceUsd: product.price_usd == null ? null : Number(product.price_usd),
});

export const formatDualPrice = ({ price, priceUsd }: DualPrice) =>
  priceUsd == null ? formatPrice(price, "MN") : `${formatPrice(price, "MN")} / ${formatPrice(priceUsd, "USD")}`;

type DualItem = DualPrice & { quantity: number };

/** Totals in both currencies; USD is null when any item lacks a USD price. */
export const getDualTotals = (items: DualItem[]): { MN: number; USD: number | null } => {
  let mn = 0;
  let usd: number | null = 0;
  for (const item of items) {
    mn += Math.round(item.price * 100) * item.quantity;
    if (usd != null) usd = item.priceUsd == null ? null : usd + Math.round(item.priceUsd * 100) * item.quantity;
  }
  return { MN: mn / 100, USD: usd == null ? null : usd / 100 };
};

export const buildDualWhatsAppOrder = (items: (DualItem & { name: string; description?: string })[]) => {
  let message = "🛒 *Mi Pedido - Lunail*\n\n";
  for (const item of items) {
    message += `• *${item.name}*\n`;
    if (item.description) message += `  ${item.description}\n`;
    const line: DualPrice = {
      price: Math.round(item.price * 100) * item.quantity / 100,
      priceUsd: item.priceUsd == null ? null : Math.round(item.priceUsd * 100) * item.quantity / 100,
    };
    message += `  x${item.quantity} - ${formatDualPrice(line)}\n\n`;
  }
  const totals = getDualTotals(items);
  message += `💰 *Total MN: ${formatPrice(totals.MN, "MN")}*\n`;
  message += totals.USD == null
    ? "💵 *Total USD: no disponible* (algún producto no tiene precio en USD)\n"
    : `💵 *Total USD: ${formatPrice(totals.USD, "USD")}*\n`;
  message += totals.USD == null ? "" : "\nPuedo pagar en MN o en USD (elegiré una de las dos monedas).\n";
  return message + "\n¡Hola! Me gustaría realizar este pedido.";
};
