import { Check } from 'lucide-react';
import { useState } from 'react';
import { ButtonLink } from '@/components/ui/button';
import { Switch } from '@/components/ui/fields';
import { signupLink } from '@/config/app-links';
import { cn } from '@/lib/cn';
import { INCLUDED, PRICING_TIERS, type BillingCycle } from '../data/plans';

const formatInr = (amount: number) => `₹${amount.toLocaleString('en-IN')}`;

/** `page`: the only section, so its title is the title of the page. */
export function PricingSection({ page = false }: { page?: boolean }) {
  const [billing, setBilling] = useState<BillingCycle>('yearly');
  const yearly = billing === 'yearly';
  const Title = page ? 'h1' : 'h2';
  return (
    <section id="pricing" className="mx-auto w-full max-w-7xl scroll-mt-16 px-4 py-16 sm:px-6 lg:py-20">
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
        <div>
          <Title className="text-2xl font-semibold tracking-tight sm:text-3xl">Plans and pricing</Title>
          <p className="mt-2 text-muted">The paid plans are free for 15 days. No credit card needed.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className={cn(yearly ? 'text-muted' : 'font-semibold')}>Monthly</span>
          <Switch label="Bill annually" hideLabel value={yearly} onChange={(checked) => setBilling(checked ? 'yearly' : 'monthly')} />
          <span className={cn(yearly ? 'font-semibold' : 'text-muted')}>Yearly, save up to 19%</span>
        </div>
      </div>

      <ul className="mt-8 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {PRICING_TIERS.map(({ code, name, yearlyPrice, monthlyPrice, points }) => {
          const price = yearly ? yearlyPrice : monthlyPrice;
          return (
            <li key={code} className="flex flex-col bg-surface p-6">
              <h3 id={`plan-${code}`} className="text-lg font-semibold">{name}</h3>
              <p className="mt-4 text-5xl font-semibold tracking-tight tabular-nums">{formatInr(price)}</p>
              <p className="mt-1 text-sm text-muted">per location and month{price > 0 && (yearly ? ', billed yearly' : ', billed monthly')}</p>
              <ul className="mt-5 mb-6 flex flex-col gap-2 text-sm">
                {points.map((text) => <li key={text} className="flex items-start gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{text}</li>)}
              </ul>
              <ButtonLink look={price ? 'primary' : 'outline'} className="mt-auto" aria-describedby={`plan-${code}`} to={signupLink(code, billing)}>{price ? 'Start Free Trial' : 'Get Started'}</ButtonLink>
            </li>
          );
        })}
      </ul>
      <p className="mt-3 text-sm text-muted">Prices for India, in rupees. GST is added.</p>

      <div className="mt-12">
        <h3 className="text-lg font-semibold">Every plan includes</h3>
        <ul className="mt-3 grid gap-x-10 border-t border-dashed border-line sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map((text) => <li key={text} className="flex items-start gap-3 border-b border-dashed border-line py-2.5"><Check aria-hidden className="mt-1 size-4 shrink-0 text-primary" />{text}</li>)}
        </ul>
      </div>
    </section>
  );
}
