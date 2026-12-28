export type PlanCode = 'free' | 'standard' | 'professional' | 'premium';
export type BillingCycle = 'monthly' | 'yearly';

export interface PricingTier {
  code: PlanCode;
  name: string;
  /** Per location and month, in rupees. The API charges the same ones: its billing/plans.ts. */
  yearlyPrice: number;
  monthlyPrice: number;
  /** What it gives. The API enforces the same: its billing/plans.ts. */
  points: string[];
}

export const PRICING_TIERS: PricingTier[] = [
  { code: 'free', name: 'Free', yearlyPrice: 0, monthlyPrice: 0, points: ['1 store', '2 people, with you', 'Manager and cashier roles'] },
  { code: 'standard', name: 'Standard', yearlyPrice: 649, monthlyPrice: 799, points: ['1 store', '5 people, with you', 'Manager and cashier roles', 'Sales, item and tax reports', 'Import from Excel and CSV'] },
  { code: 'professional', name: 'Professional', yearlyPrice: 1299, monthlyPrice: 1599, points: ['Up to 5 stores', '25 people, with you', 'All roles, and access per store', 'Sales, item and tax reports', 'Import from Excel and CSV'] },
  { code: 'premium', name: 'Premium', yearlyPrice: 2099, monthlyPrice: 2599, points: ['Any number of stores', 'Any number of people', 'All roles, and access per store', 'Sales, item and tax reports', 'Import from Excel and CSV', 'Your questions answered first'] },
];

/** In every plan, also in the free one. */
export const INCLUDED = [
  'Billing with barcode, cash, card and UPI',
  'GST invoices and receipts',
  'Hold bills, returns and credit notes',
  'POS registers with counted cash',
  'Items with variants and pictures',
  'Stock on hand and adjustments',
  'Customers and what they bought',
  'Low stock list',
  'All your data as one Excel file',
  'A private database for your business',
  'Email support',
];
