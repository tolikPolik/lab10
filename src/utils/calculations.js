export const DISCOUNT_THRESHOLD = 7000;
export function cartTotals(items) {
  const subtotal = items.reduce((s, p) => s + p.price * p.quantity, 0);
  const discount =
    subtotal >= DISCOUNT_THRESHOLD ? Math.round(subtotal * 0.1) : 0;
  const total = subtotal - discount;
  const vat = (total * 20) / 120;
  return {
    subtotal,
    discount,
    vat,
    total,
    count: items.reduce((s, p) => s + p.quantity, 0),
  };
}
