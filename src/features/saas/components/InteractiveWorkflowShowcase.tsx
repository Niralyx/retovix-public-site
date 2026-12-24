import { BarChart3, Boxes, Check, CreditCard, Receipt, ShoppingBag } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/cn';

interface WorkflowTab {
  id: string;
  label: string;
  icon: typeof Receipt;
  headline: string;
  description: string;
  bullets: string[];
  metricLabel: string;
  metricValue: string;
  previewRows: Array<{ label: string; value: string; tone?: 'primary' | 'success' | 'neutral' }>;
}

const TABS: WorkflowTab[] = [
  {
    id: 'billing',
    label: 'POS Checkout',
    icon: Receipt,
    headline: 'Bill customers in under a second with zero double-charges',
    description:
      'Scan barcodes, weigh loose produce, apply item or bill discounts, split Cash + UPI + Card payments, and print or email GST invoices from one screen.',
    bullets: [
      'Barcode lookup under 300ms per item',
      'Idempotent checkout keys prevent duplicate bills on weak Wi-Fi',
      'Park held carts and resume on any counter in the branch',
    ],
    metricLabel: 'Average checkout time',
    metricValue: '< 1.0 sec',
    previewRows: [
      { label: 'Butter Croissant x 2', value: '₹130.00' },
      { label: 'Filter Coffee Blend (250g)', value: '₹240.00' },
      { label: 'CGST + SGST (5%)', value: '₹18.50', tone: 'neutral' },
      { label: 'Split Payment (Cash + UPI)', value: 'Paid ₹388.50', tone: 'success' },
    ],
  },
  {
    id: 'inventory',
    label: 'Stock & Transfers',
    icon: Boxes,
    headline: 'Every branch balance equals the exact sum of its movements',
    description:
      'Track moving-average branch valuation, prevent overselling with conditional updates, manage batch expiry (FEFO), and transfer goods between branches.',
    bullets: [
      'Request -> Approve -> Dispatch -> Receive branch stock workflow',
      'Transit losses logged with mandatory audit reasons',
      'Low-stock alerts before popular SKUs run dry',
    ],
    metricLabel: 'Stock accuracy guarantee',
    metricValue: '100% ledger-backed',
    previewRows: [
      { label: 'Chennai Main Bakery', value: '428 SKUs · In stock', tone: 'success' },
      { label: 'Madurai Grocery Branch', value: '12 SKUs · Low stock', tone: 'primary' },
      { label: 'Transfer TRF-2026-019', value: 'Dispatched (In transit)', tone: 'neutral' },
      { label: 'Closing Valuation', value: '₹14,82,400' },
    ],
  },
  {
    id: 'purchasing',
    label: 'Purchases & GRN',
    icon: ShoppingBag,
    headline: 'Receive partial shipments and update supplier ledgers automatically',
    description:
      'Draft purchase orders, approve vendor costs, record partial or direct goods receipts (GRN), and reconcile supplier payables cleanly.',
    bullets: [
      'Stock increases on goods receipt — never on draft POs',
      'Records batch, expiry, and weighted average unit cost',
      'Track open vendor balances and supplier payments',
    ],
    metricLabel: 'Receipt reconciliation',
    metricValue: 'Zero manual entry',
    previewRows: [
      { label: 'PO-2026-104 (Nilgiri Dairy)', value: 'Approved' },
      { label: 'GRN-088 Received', value: '+240 Litres · ₹13,920', tone: 'success' },
      { label: 'Weighted Avg Cost Updated', value: '₹58.00 / L' },
      { label: 'Supplier Balance', value: '₹42,600 payable', tone: 'neutral' },
    ],
  },
  {
    id: 'reports',
    label: 'Owner Console',
    icon: BarChart3,
    headline: 'Watch every counter, cash register, and branch from anywhere',
    description:
      'Compare branch sales side-by-side, verify blind register closings against expected cash, export GST summaries, and email invoices from your own shop SMTP.',
    bullets: [
      'Blind register close catches cash variance automatically',
      'All-branches consolidated or single-branch drilldown',
      'Custom shop SMTP with delivery logs and fallback',
    ],
    metricLabel: 'Provisioning speed',
    metricValue: '< 60 sec setup',
    previewRows: [
      { label: 'Today Net Sales (3 branches)', value: '₹1,84,920', tone: 'success' },
      { label: 'Register #1 Closing Diff', value: '₹0.00 variance', tone: 'success' },
      { label: 'UPI + Card Collections', value: '₹1,12,400' },
      { label: 'Gross Margin', value: '28.4%', tone: 'primary' },
    ],
  },
];

export function InteractiveWorkflowShowcase() {
  const [activeId, setActiveId] = useState<string>('billing');
  const active = TABS.find((t) => t.id === activeId) ?? TABS[0]!;

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-2xl text-center">
        <Badge variant="primary" size="md">Interactive preview</Badge>
        <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Built for fast counters and clean accounting
        </h2>
        <p className="mt-2 text-sm text-muted sm:text-base">
          Explore the core workflows included in every Retovix POS workspace from day one.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {TABS.map((tab) => {
          const isSelected = tab.id === active.id;
          return (
            <Button
              key={tab.id}
              type="button"
              variant={isSelected ? 'primary' : 'outline'}
              size="md"
              leftIcon={tab.icon}
              onClick={() => setActiveId(tab.id)}
            >
              {tab.label}
            </Button>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 rounded-md border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <h3 className="text-xl font-bold text-foreground sm:text-2xl">{active.headline}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{active.description}</p>
            <ul className="mt-5 space-y-2.5 text-sm text-foreground">
              {active.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4 text-xs text-muted">
            <CreditCard aria-hidden className="size-4 text-primary" />
            <span>{active.metricLabel}:</span>
            <span className="font-semibold text-foreground">{active.metricValue}</span>
          </div>
        </div>

        <div className="rounded-md border border-line bg-page p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <span className="text-xs font-semibold tracking-wider text-muted uppercase">{active.label} Live View</span>
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success">
              <span className="size-2 rounded-full bg-success" />
              Active
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {active.previewRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-md border border-line bg-surface px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-foreground">{row.label}</span>
                <span
                  className={cn(
                    'font-mono font-semibold',
                    row.tone === 'success'
                      ? 'text-success'
                      : row.tone === 'primary'
                        ? 'text-primary'
                        : 'text-muted',
                  )}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
