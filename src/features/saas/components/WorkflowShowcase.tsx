import { BarChart3, Boxes, Check, MonitorCheck, Receipt } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface Workflow {
  id: string;
  label: string;
  icon: typeof Receipt;
  headline: string;
  description: string;
  bullets: string[];
  example: { label: string; value: string }[];
}

const WORKFLOWS: Workflow[] = [
  {
    id: 'billing', label: 'Billing', icon: Receipt, headline: 'Bill quickly, and never twice',
    description: 'Scan or search items, give a discount, and take cash, card, UPI or a mix of them.',
    bullets: ['A lost connection does not save the same bill twice', 'Hold a bill and continue it later', 'Print a receipt or a GST invoice'],
    example: [{ label: 'Butter Croissant x 2', value: '₹130.00' }, { label: 'Filter Coffee 250 g', value: '₹240.00' }, { label: 'CGST + SGST (5%)', value: '₹18.50' }, { label: 'Paid by cash and UPI', value: '₹388.50' }],
  },
  {
    id: 'stock', label: 'Items and Stock', icon: Boxes, headline: 'Know what is on your shelves',
    description: 'Every sale, return and correction moves the stock, so the number on the screen has a reason.',
    bullets: ['Sizes and colours as variants with their own stock', 'Items and opening stock from Excel or CSV', 'Adjustments with a reason and an undo'],
    example: [{ label: 'Basmati Rice 5 kg', value: '42 in stock' }, { label: 'Cotton Shirt, Blue, M', value: '8 in stock' }, { label: 'Damaged goods', value: '−2' }],
  },
  {
    id: 'registers', label: 'Registers', icon: MonitorCheck, headline: 'Every drawer closes with counted cash',
    description: 'Each counter opens with its cash and closes with what the cashier counted. You see the difference.',
    bullets: ['Cash in and cash out with a note', 'Refunds are taken off the drawer', 'Staff see only what their role needs'],
    example: [{ label: 'Opening cash', value: '₹2,000.00' }, { label: 'Expected cash', value: '₹9,450.00' }, { label: 'Counted cash', value: '₹9,450.00' }, { label: 'Difference', value: '₹0.00' }],
  },
  {
    id: 'reports', label: 'Reports', icon: BarChart3, headline: 'See how the day went',
    description: 'Sales by day and payment method, best-selling items, and tax by rate and HSN code.',
    bullets: ['Choose any days and one store or all', 'Returns are already taken off', 'Download as CSV for your accountant'],
    example: [{ label: 'Sales after returns', value: '₹24,920.00' }, { label: 'Bills', value: '118' }, { label: 'UPI and card', value: '₹16,240.00' }, { label: 'Tax', value: '₹1,186.67' }],
  },
];

export function WorkflowShowcase() {
  const [chosen, setChosen] = useState('billing');
  const active = WORKFLOWS.find(({ id }) => id === chosen) ?? (WORKFLOWS[0] as Workflow);
  return (
    <section id="features" className="mx-auto w-full max-w-7xl scroll-mt-16 px-4 py-14 sm:px-6">
      <h2 className="mx-auto max-w-2xl text-center text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">What you can do from the first day</h2>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {WORKFLOWS.map(({ id, label, icon }) => (
          <Button key={id} type="button" variant={id === active.id ? 'primary' : 'outline'} aria-pressed={id === active.id} leftIcon={icon} onClick={() => setChosen(id)}>{label}</Button>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-1 gap-6 rounded-md border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h3 className="text-xl font-bold text-foreground sm:text-2xl">{active.headline}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">{active.description}</p>
          <ul className="mt-5 space-y-2.5 text-sm text-foreground">
            {active.bullets.map((text) => <li key={text} className="flex items-start gap-2.5"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{text}</li>)}
          </ul>
        </div>
        <div className="rounded-md border border-line bg-page p-5 lg:col-span-5">
          <p className="border-b border-line pb-3 text-sm font-semibold">Example</p>
          <dl className="mt-4 space-y-2.5">
            {active.example.map(({ label, value }) => (
              <div key={label} className="flex items-center justify-between gap-3 rounded-md border border-line bg-surface px-3.5 py-2.5 text-xs"><dt className="font-medium">{label}</dt><dd className="font-semibold tabular-nums">{value}</dd></div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
