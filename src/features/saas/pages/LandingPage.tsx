import { Check } from 'lucide-react';
import type { ReactNode } from 'react';
import { ShopBackdrop } from '@/components/layout/backdrop';
import { ButtonLink } from '@/components/ui/button';
import { signupLink } from '@/config/app-links';
import { ROUTES } from '@/config/routes';
import { cn } from '@/lib/cn';
import { PricingSection } from '../components/PricingSection';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { TryCounter } from '../components/TryCounter';
import { WorkflowShowcase } from '../components/WorkflowShowcase';

const STEPS = [
  { title: 'Sign up', text: 'Choose a plan. The paid ones are free for 15 days, and no credit card is needed.' },
  { title: 'Confirm your email', text: 'Enter the 6-digit code that we send to your address.' },
  { title: 'Set up your business', text: 'Enter its name, type, state and GSTIN. It gets a private database.' },
  { title: 'Add items and bill', text: 'A checklist leads you through items, stock, registers and your team.' },
];

interface TradeProps {
  id?: string;
  title: string;
  image: string;
  alt: string;
  points: string[];
  /** The picture at the end of the row. */
  turned?: boolean;
  children: ReactNode;
}

const Trade = ({ id, title, image, alt, points, turned, children }: TradeProps) => (
  <article id={id} className="grid scroll-mt-16 items-center gap-6 md:grid-cols-2 md:gap-12">
    <img src={image} alt={alt} loading="lazy" className={cn('aspect-[3/2] w-full rounded-md bg-subtle object-cover', turned && 'md:order-last')} />
    <div>
      <h2 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{title}</h2>
      <p className="mt-3 text-muted">{children}</p>
      <ul className="mt-5 divide-y divide-dashed divide-line border-y border-dashed border-line">
        {points.map((text) => <li key={text} className="flex items-start gap-3 py-2.5"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{text}</li>)}
      </ul>
    </div>
  </article>
);

export function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-foreground">
      <title>Retovix POS: billing and stock for your shop</title>
      <SiteHeader />
      <main className="flex-1 overflow-x-clip">
        <section className="relative isolate overflow-hidden bg-ink text-on-ink">
          <ShopBackdrop className="opacity-25" />
          <div className="mx-auto grid w-full max-w-7xl items-start gap-12 px-4 pt-12 pb-16 sm:px-6 sm:pt-16 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 lg:pb-24">
            <div className="lg:pt-8">
              <h1 className="text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl">Your shop, one bill at a time.</h1>
              <p className="mt-5 max-w-xl text-lg text-on-ink/85">Retovix POS handles billing, stock, returns and GST invoices, so you spend less time on details and more time with your customers.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink look="accent" size="lg" to={signupLink('professional', 'yearly')}>Start Free Trial</ButtonLink>
                <ButtonLink look="inkOutline" size="lg" to={ROUTES.pricing}>See Pricing</ButtonLink>
              </div>
              <p className="mt-4 text-sm text-on-ink/75">Free for 15 days. No credit card needed.</p>
            </div>
            <TryCounter />
          </div>
        </section>

        <WorkflowShowcase />

        <div className="border-y border-line bg-surface">
          <div id="retail" className="mx-auto flex w-full max-w-7xl scroll-mt-16 flex-col gap-16 px-4 py-16 sm:px-6 lg:py-20">
            <Trade
              title="For retail shops" image="/images/retail-showroom.jpg" alt="Checkout counter of a shop with a barcode scanner"
              points={['Items with variants, pictures and barcodes', 'GST invoices with HSN codes, CGST and SGST', 'Returns with refund and credit note']}
            >
              Grocery, supermarkets, clothing, electronics and hardware: barcode billing, sizes and colours, and goods sold by weight.
            </Trade>
            <Trade
              id="restaurants" turned title="For bakeries and cafes" image="/images/restaurant-counter.jpg" alt="Counter of a bakery and coffee shop"
              points={['One bill paid by cash, UPI and card together', 'Hold a bill and continue it later', 'Sales by day and best-selling items']}
            >
              Bill at the counter, keep several customers waiting without losing their items, and close each drawer with counted cash.
            </Trade>
          </div>
        </div>

        <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">From sign-up to the first bill</h2>
          <ol className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ title, text }, i) => (
              <li key={title} className="border-t-2 border-foreground pt-4">
                <p aria-hidden className="text-4xl font-semibold tracking-tight text-primary tabular-nums">{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{title}</h3>
                <p className="mt-1 text-muted">{text}</p>
              </li>
            ))}
          </ol>
        </section>

        <div className="border-t border-line bg-surface"><PricingSection /></div>
      </main>
      <SiteFooter />
    </div>
  );
}
