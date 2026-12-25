export interface TryItem {
  id: string;
  name: string;
  /** In paise, with tax. */
  price: number;
  taxPercent: number;
}
export type Counts = Record<string, number>;

/** For trying the counter on the start page. */
export const TRY_ITEMS: TryItem[] = [
  { id: 'croissant', name: 'Butter Croissant', price: 6500, taxPercent: 5 },
  { id: 'coffee', name: 'Filter Coffee 250 g', price: 24000, taxPercent: 5 },
  { id: 'rice', name: 'Basmati Rice 1 kg', price: 12000, taxPercent: 5 },
  { id: 'notebook', name: 'Notebook 200 Pages', price: 5500, taxPercent: 0 },
  { id: 'shirt', name: 'Cotton Shirt, M', price: 79900, taxPercent: 5 },
  { id: 'earphones', name: 'Earphones', price: 49900, taxPercent: 18 },
];

export const rupees = (paise: number) => (paise / 100).toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

/** Lines, tax inside the prices, and the total. */
export function billOf(counts: Counts, items = TRY_ITEMS) {
  const lines = items.flatMap((item) => {
    const count = counts[item.id] ?? 0;
    return count > 0 ? [{ ...item, count, amount: item.price * count }] : [];
  });
  return {
    lines,
    tax: lines.reduce((sum, { amount, taxPercent }) => sum + Math.round((amount * taxPercent) / (100 + taxPercent)), 0),
    total: lines.reduce((sum, { amount }) => sum + amount, 0),
  };
}
