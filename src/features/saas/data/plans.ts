export type PlanCode = 'free' | 'standard' | 'professional' | 'premium';
export type BillingCycle = 'monthly' | 'yearly';

export interface PricingTier {
  code: PlanCode;
  name: string;
  /** Per location and month, in rupees. The API charges the same ones: its billing/plans.ts. */
  yearlyPrice: number;
  monthlyPrice: number;
}

export const PRICING_TIERS: PricingTier[] = [
  { code: 'free', name: 'Free', yearlyPrice: 0, monthlyPrice: 0 },
  { code: 'standard', name: 'Standard', yearlyPrice: 649, monthlyPrice: 799 },
  { code: 'professional', name: 'Professional', yearlyPrice: 1299, monthlyPrice: 1599 },
  { code: 'premium', name: 'Premium', yearlyPrice: 2099, monthlyPrice: 2599 },
];

/** What version 1 does. No plan limits any of it, so the plans show one list. */
export const INCLUDED = [
  'Billing with barcode, cash, card and UPI',
  'GST invoices and receipts',
  'Hold bills, returns and credit notes',
  'POS registers with counted cash',
  'Items with variants and pictures',
  'Import from Excel and CSV',
  'Stock on hand and adjustments',
  'Customers and what they bought',
  'Staff with roles and access per store',
  'Sales, item and tax reports',
  'A private database for your business',
  'Email support',
];
