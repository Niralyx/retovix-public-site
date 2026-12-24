export type PlanCode = 'free' | 'standard' | 'professional' | 'premium';
export type BillingCycle = 'monthly' | 'yearly';

export interface PlanFeatureItem {
  text: string;
  badge?: string;
}

export interface PricingTier {
  code: PlanCode;
  name: string;
  yearlyPrice: number;
  monthlyPrice: number;
  ctaLabel: string;
  popular?: boolean;
  tagline: string;
  volumeLine: string;
  inheritsLabel: string;
  features: PlanFeatureItem[];
}

export const PRICING_TIERS: PricingTier[] = [
  {
    code: 'free',
    name: 'FREE',
    yearlyPrice: 0,
    monthlyPrice: 0,
    ctaLabel: 'GET STARTED',
    tagline: 'Essential features for businesses managed by a single owner',
    volumeLine: '20 Purchase Orders & Bills',
    inheritsLabel: 'Key features :',
    features: [
      { text: 'Inventory Management' },
      { text: 'Customer Management' },
      { text: 'Sales Management' },
      { text: 'Purchase Management' },
      { text: 'Real-time Reports and Dashboards' },
      { text: 'Single Branch Register' },
      { text: '1,500 API calls per day' },
    ],
  },
  {
    code: 'standard',
    name: 'STANDARD',
    yearlyPrice: 649,
    monthlyPrice: 799,
    ctaLabel: 'START FREE TRIAL',
    tagline: 'Key features for businesses that are getting started',
    volumeLine: '500 Purchase Orders & Bills',
    inheritsLabel: 'Everything in Free +',
    features: [
      { text: 'Serial & Batch Tracking' },
      { text: 'Barcode Generation' },
      { text: 'Price Lists' },
      { text: 'Multi Location Management' },
      { text: 'Customisable & Scheduled Reports' },
      { text: 'Custom Views and Custom Fields' },
      { text: 'E-way Bills' },
      { text: '2,500 API calls per day' },
    ],
  },
  {
    code: 'professional',
    name: 'PROFESSIONAL',
    yearlyPrice: 1299,
    monthlyPrice: 1599,
    ctaLabel: 'START FREE TRIAL',
    popular: true,
    tagline: 'Powerful features for businesses that are expanding',
    volumeLine: '2,500 Purchase Orders & Bills',
    inheritsLabel: 'Everything in Standard +',
    features: [
      { text: 'Offers & Promotions', badge: 'Early Access' },
      { text: 'Composite Items' },
      { text: 'Session & Cash Tracking' },
      { text: 'Backorders & Drop Shipments' },
      { text: 'Automation - E-Mail Alerts, Field Updates' },
      { text: 'Custom Shop SMTP Sender' },
      { text: '5,000 API calls per day' },
    ],
  },
  {
    code: 'premium',
    name: 'PREMIUM',
    yearlyPrice: 2099,
    monthlyPrice: 2599,
    ctaLabel: 'START FREE TRIAL',
    tagline: 'Comprehensive features for established businesses',
    volumeLine: '5,000 Purchase Orders & Bills',
    inheritsLabel: 'Everything in Professional +',
    features: [
      { text: 'Advanced Offers', badge: 'Early Access' },
      { text: 'Price Management', badge: 'Early Access' },
      { text: 'Loyalty Programs' },
      { text: 'Warehouse Picklists & Bins' },
      { text: 'Custom Modules' },
      { text: 'Custom Roles & Multi-Branch Approvals' },
      { text: 'Automation - Webhooks, Functions, Schedulers' },
      { text: '7,500 API calls per day' },
    ],
  },
];

export const INDIAN_STATES = [
  'Andaman and Nicobar Islands',
  'Andhra Pradesh',
  'Arunachal Pradesh',
  'Assam',
  'Bihar',
  'Chandigarh',
  'Chhattisgarh',
  'Dadra and Nagar Haveli and Daman and Diu',
  'Delhi',
  'Goa',
  'Gujarat',
  'Haryana',
  'Himachal Pradesh',
  'Jammu and Kashmir',
  'Jharkhand',
  'Karnataka',
  'Kerala',
  'Ladakh',
  'Lakshadweep',
  'Madhya Pradesh',
  'Maharashtra',
  'Manipur',
  'Meghalaya',
  'Mizoram',
  'Nagaland',
  'Odisha',
  'Puducherry',
  'Punjab',
  'Rajasthan',
  'Sikkim',
  'Tamil Nadu',
  'Telangana',
  'Tripura',
  'Uttar Pradesh',
  'Uttarakhand',
  'West Bengal',
].map((state) => ({ value: state, label: state }));

export const INDUSTRY_OPTIONS = [
  { value: 'grocery', label: 'Grocery & Mini Mart' },
  { value: 'bakery', label: 'Bakery & Sweet Shop' },
  { value: 'clothing', label: 'Clothing & Fashion' },
  { value: 'electronics', label: 'Electronics & Mobile' },
  { value: 'restaurant', label: 'Restaurant & Cafe' },
  { value: 'pharmacy', label: 'Medical & Wellness' },
  { value: 'hardware', label: 'Hardware & Home Goods' },
  { value: 'general', label: 'General Retail' },
];

export const BUSINESS_TYPES_BY_VERTICAL = {
  retail: [
    { value: 'grocery', label: 'Grocery & Departmental Store' },
    { value: 'bakery', label: 'Bakery & Sweet Shop' },
    { value: 'clothing', label: 'Apparel, Footwear & Fashion' },
    { value: 'electronics', label: 'Electronics, Mobile & Appliances' },
    { value: 'hardware', label: 'Hardware, Stationery & Gifts' },
    { value: 'pharmacy', label: 'Medical Retail (Compliance Gated)' },
    { value: 'general', label: 'General Retail Store' },
  ],
  restaurant: [
    { value: 'restaurant', label: 'Fine Dining & Family Restaurant' },
    { value: 'cafe', label: 'Cafe, Coffee Shop & Juice Bar' },
    { value: 'qsr', label: 'Quick Service & Takeaway (QSR)' },
    { value: 'bakery', label: 'Bakery Cafe & Dessert Parlor' },
  ],
} as const;
