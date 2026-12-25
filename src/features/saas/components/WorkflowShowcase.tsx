import { BarChart3, Boxes, Check, MonitorCheck, Receipt } from 'lucide-react';
import { useState } from 'react';
import { Slip, SlipPart, SlipRow } from '@/components/shared/receipt';
import { cn } from '@/lib/cn';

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

/** The parts of the app, and beside them what one of them writes down. */
export function WorkflowShowcase() {
  const [chosen, setChosen] = useState('billing');
  const active = WORKFLOWS.find(({ id }) => id === chosen) ?? (WORKFLOWS[0] as Workflow);
  return (
    <section id="features" className="mx-auto w-full max-w-7xl scroll-mt-16 px-4 py-16 sm:px-6 lg:py-20">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">What you can do from the first day</h2>
      <div className="mt-8 grid overflow-hidden rounded-md border border-line bg-surface lg:grid-cols-[14rem_minmax(0,1fr)_minmax(0,22rem)]">
        <div className="grid grid-cols-2 content-start gap-1 border-b border-line p-2 lg:grid-cols-1 lg:border-e lg:border-b-0">
          {WORKFLOWS.map(({ id, label, icon: Icon }) => (
            <button
              key={id} type="button" aria-pressed={id === active.id} onClick={() => setChosen(id)}
              className={cn('flex min-h-12 items-center gap-3 rounded-md px-3 text-start transition-colors focus-visible:outline-2 focus-visible:outline-focus', id === active.id ? 'bg-foreground font-semibold text-surface' : 'hover:bg-subtle')}
            >
              <Icon aria-hidden className="size-5 shrink-0" />{label}
            </button>
          ))}
        </div>
        <div className="p-6 lg:min-h-80 lg:p-8">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{active.headline}</h3>
          <p className="mt-2 text-muted">{active.description}</p>
          <ul className="mt-5 flex flex-col gap-2.5">
            {active.bullets.map((text) => <li key={text} className="flex items-start gap-3"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{text}</li>)}
          </ul>
        </div>
        <div className="bg-counter p-6 lg:p-8">
          <Slip>
            <p className="text-xs text-muted">Example</p>
            <p className="text-base font-semibold">{active.label}</p>
            <SlipPart>{active.example.map(({ label, value }) => <SlipRow key={label} name={label} value={value} />)}</SlipPart>
          </Slip>
        </div>
      </div>
    </section>
  );
}
