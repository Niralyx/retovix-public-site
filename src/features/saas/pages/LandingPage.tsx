import { ArrowRight, Check, Layers, Store, UtensilsCrossed } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { signupLink } from '@/config/app-links';
import { ROUTES } from '@/config/routes';
import { PricingSection } from '../components/PricingSection';
import { ScrollReveal } from '../components/ScrollReveal';
import { SiteFooter } from '../components/SiteFooter';
import { SiteHeader } from '../components/SiteHeader';
import { WorkflowShowcase } from '../components/WorkflowShowcase';

const JOURNEY_STEPS = [
  { step: '1', title: 'Sign up', desc: 'Choose a plan. The paid ones are free for 15 days, and no credit card is needed.' },
  { step: '2', title: 'Confirm your email', desc: 'Enter the 6-digit code that we send to your address.' },
  { step: '3', title: 'Set up your business', desc: 'Enter its name, type, state and GSTIN. It gets a private database.' },
  { step: '4', title: 'Add items and bill', desc: 'A checklist leads you through items, stock, registers and your team.' },
];

export function LandingPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-page text-foreground">
      <SiteHeader />

      <main className="overflow-x-clip flex-1">
        {/* Hero section inspired by modern dark-backdrop retail POS storytelling */}
        <section className="mx-auto w-full max-w-[1400px] px-3 pt-3 sm:px-6 sm:pt-4">
          <div className="relative overflow-hidden rounded-2xl border border-line bg-foreground text-surface">
            <img
              src="/images/hero-pos-scene.jpg"
              alt=""
              className="animate-kenburns pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-55"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-foreground/65 via-foreground/55 to-foreground/90"
            />

            <div className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-4 pt-20 pb-12 text-center sm:px-8 sm:pt-28 sm:pb-14">
              <h1 className="text-4xl font-extrabold tracking-tight text-surface sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Does your POS give you more time with your customers?
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-surface/90 sm:text-lg">
                Retovix POS handles billing, stock, returns and GST invoices, so you spend less time on details and more time with your customers.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <a href={signupLink('professional', 'yearly')}>
                  <Button size="lg" rightIcon={ArrowRight} className="px-7 font-semibold uppercase tracking-wide">
                    Start Free Trial
                  </Button>
                </a>
                <Link to={ROUTES.pricing}>
                  <Button size="lg" variant="outline" className="border-surface/40 bg-foreground/40 text-surface hover:bg-surface/15">See Plans and Pricing</Button>
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* What it does */}
        <ScrollReveal>
          <WorkflowShowcase />
        </ScrollReveal>

        {/* Vertical showcases: Retail & Restaurants */}
        <section id="retail" className="scroll-mt-16 border-y border-line bg-surface">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 py-14 sm:px-6 md:grid-cols-2">
            <ScrollReveal direction="left">
              <article className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-line bg-page">
                <div className="aspect-[16/9] overflow-hidden border-b border-line bg-foreground">
                  <img
                    src="/images/retail-showroom.jpg"
                    alt="Checkout counter of a shop with a barcode scanner"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-md bg-primary-subtle text-primary">
                      <Store aria-hidden className="size-5" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">For Retail Shops</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    For grocery, supermarkets, clothing, electronics and hardware: barcode billing, sizes and colours, and goods sold by weight.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-foreground">
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Items with variants, pictures and barcodes</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> GST invoices with HSN codes, CGST and SGST</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Returns with refund and credit note</li>
                  </ul>
                </div>
                <div className="border-t border-line bg-surface px-6 py-3.5">
                  <a href={signupLink('professional', 'yearly')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                    Start free trial <ArrowRight aria-hidden className="size-3.5" />
                  </a>
                </div>
              </article>
            </ScrollReveal>

            <ScrollReveal direction="right" delayMs={100}>
              <article id="restaurants" className="scroll-mt-20 group flex h-full flex-col justify-between overflow-hidden rounded-md border border-line bg-page">
                <div className="aspect-[16/9] overflow-hidden border-b border-line bg-foreground">
                  <img
                    src="/images/restaurant-counter.jpg"
                    alt="Counter of a bakery and coffee shop"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-9 items-center justify-center rounded-md bg-primary-subtle text-primary">
                      <UtensilsCrossed aria-hidden className="size-5" />
                    </div>
                    <h2 className="text-xl font-bold text-foreground">For Bakeries and Cafes</h2>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Bill at the counter, keep several customers waiting without losing their items, and close each drawer with counted cash.
                  </p>
                  <ul className="mt-4 space-y-2 text-xs font-medium text-foreground">
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> One bill paid by cash, UPI and card together</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Hold a bill and continue it later</li>
                    <li className="flex items-center gap-2"><Check aria-hidden className="size-3.5 text-primary" /> Sales by day and best-selling items</li>
                  </ul>
                </div>
                <div className="border-t border-line bg-surface px-6 py-3.5">
                  <a href={signupLink('standard', 'yearly')} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline">
                    Start free trial <ArrowRight aria-hidden className="size-3.5" />
                  </a>
                </div>
              </article>
            </ScrollReveal>
          </div>
        </section>

        {/* 4-Step onboarding flow strip */}
        <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6">
          <ScrollReveal>
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Start in four steps
              </h2>
            </div>
          </ScrollReveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {JOURNEY_STEPS.map((item, idx) => (
              <ScrollReveal key={item.step} delayMs={idx * 90}>
                <div className="flex h-full flex-col justify-between rounded-md border border-line bg-surface p-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-primary">
                      <Layers aria-hidden className="size-3.5" /> Step {item.step}
                    </span>
                    <h3 className="mt-2.5 text-base font-bold text-foreground">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-muted">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </section>

        {/* Full Pricing Section */}
        <div className="border-t border-line bg-surface">
          <ScrollReveal>
            <PricingSection />
          </ScrollReveal>
        </div>
      </main>

      <SiteFooter />

    </div>
  );
}
