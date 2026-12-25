import { Check } from 'lucide-react';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/fields';
import { signupLink } from '@/config/app-links';
import { cn } from '@/lib/cn';
import { INCLUDED, PRICING_TIERS, type BillingCycle } from '../data/plans';

function formatInr(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function PricingSection({ showHeader = true }: { showHeader?: boolean }) {
  const [billing, setBilling] = useState<BillingCycle>('yearly');
  const yearly = billing === 'yearly';

  return (
    <section id="pricing" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      {showHeader && (
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Plans and pricing
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            The paid plans are free for 15 days. No credit card needed.
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-md border border-line bg-surface px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span aria-hidden className="inline-flex size-5 items-center justify-center rounded-full border border-line bg-subtle text-[10px] font-bold">
            IN
          </span>
          <span>India (INR)</span>
        </div>

        <div className="flex items-center gap-3">
          <span className={cn('text-sm font-medium', !yearly ? 'text-foreground' : 'text-muted')}>Monthly</span>
          <Switch
            label="Bill annually"
            hideLabel
            value={yearly}
            onChange={(checked) => setBilling(checked ? 'yearly' : 'monthly')}
          />
          <span className={cn('text-sm font-medium', yearly ? 'text-foreground' : 'text-muted')}>Yearly</span>
          <Badge variant="primary" size="sm">Save up to 19%</Badge>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="grid grid-cols-1 gap-4 sm:min-w-[960px] sm:grid-cols-4 lg:gap-5">
        {PRICING_TIERS.map((tier) => {
          const price = yearly ? tier.yearlyPrice : tier.monthlyPrice;

          return (
            <article
              key={tier.code}
              className="flex flex-col rounded-md border border-line bg-surface p-5 lg:p-6"
            >
              <div className="text-center">
                <p className="text-sm font-semibold tracking-wider text-foreground uppercase">{tier.name}</p>
                <p className="mt-4 text-4xl font-bold tracking-tight text-foreground">{formatInr(price)}</p>
                <p className="mt-1 min-h-8 text-xs text-muted">
                  {price === 0
                    ? 'per location and month'
                    : yearly
                      ? 'per location and month, billed yearly'
                      : 'per location and month, billed monthly'}
                </p>

                <div className="mt-4">
                  <a href={signupLink(tier.code, billing)}>
                    <Button fullWidth variant={price === 0 ? 'outline' : 'primary'}>
                      {price === 0 ? 'Get Started' : 'Start Free Trial'}
                    </Button>
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      </div>

      <div className="mt-8 rounded-md border border-line bg-surface p-5 sm:p-6">
        <h3 className="text-base font-semibold text-foreground">Every plan includes</h3>
        <ul className="mt-4 grid gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {INCLUDED.map((text) => <li key={text} className="flex items-start gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />{text}</li>)}
        </ul>
      </div>

      <p className="mt-6 text-center text-xs text-muted">
        GST is added to these prices.
      </p>
    </section>
  );
}
