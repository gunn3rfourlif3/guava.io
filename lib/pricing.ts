import { getProduct } from "./products";

/** Flat shipping in ZAR — placeholder business rule, adjust as needed. */
export const SHIPPING_FLAT = 120;

export type CartLine = { slug: string; qty: number };

/** Server-trusted totals: prices always come from the catalogue, never the client. */
export function priceCart(lines: CartLine[]) {
  const items = lines.flatMap(({ slug, qty }) => {
    const product = getProduct(slug);
    if (!product || product.price === null || !Number.isInteger(qty) || qty < 1 || qty > 10) return [];
    return [{ product, qty }];
  });
  const subtotal = items.reduce((s, i) => s + (i.product.price as number) * i.qty, 0);
  const shipping = items.length ? SHIPPING_FLAT : 0;
  return { items, subtotal, shipping, total: subtotal + shipping };
}
