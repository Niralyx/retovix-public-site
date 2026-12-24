import { Check } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/fields';
import { ROUTES } from '@/config/routes';
import { cn } from '@/lib/cn';
import { PRICING_TIERS, type BillingCycle, type PlanCode } from '../data/plans';

function formatInr(amount: number) {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function PricingSection({ showHeader = true }: { showHeader?: boolean }) {
  const navigate = useNavigate();
  const [billing, setBilling] = useState<BillingCycle>('yearly');
  const yearly = billing === 'yearly';

  const pickPlan = (plan: PlanCode) => {
    void navigate(`${ROUTES.signup}?plan=${plan}&billing=${billing}`);
  };

  return (
    <section id="pricing" className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
      {showHeader && (
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Simple plans built to scale with every branch
          </h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            Start with a 15-day free trial on any plan — Free, Standard, Professional, or Premium. No credit card needed.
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
          <Badge variant="primary" size="sm">Save up to 20%</Badge>
        </div>
      </div>

      <div className="mt-6 overflow-x-auto pt-4 pb-2">
        <div className="grid grid-cols-1 gap-4 sm:min-w-[960px] sm:grid-cols-4 lg:gap-5">
        {PRICING_TIERS.map((tier) => {
          const price = yearly ? tier.yearlyPrice : tier.monthlyPrice;
          const popular = Boolean(tier.popular);

          return (
            <article
              key={tier.code}
              className={cn(
                'relative flex flex-col rounded-md bg-surface p-5 lg:p-6',
                popular ? 'border-2 border-foreground' : 'border border-line',
              )}
            >
              {popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-md bg-foreground px-3.5 py-1 text-xs font-semibold text-surface">
                  Most Popular
                </div>
              )}

              <div className="text-center">
                <p className="text-sm font-semibold tracking-wider text-foreground uppercase">{tier.name}</p>
                <p className="mt-4 text-4xl font-bold tracking-tight text-foreground">{formatInr(price)}</p>
                <p className="mt-1 min-h-8 text-xs text-muted">
                  {price === 0
                    ? '/location/month free forever'
                    : yearly
                      ? '/location/month billed annually'
                      : '/location/month billed monthly'}
                </p>

                <div className="mt-4">
                  <Button
                    type="button"
                    fullWidth
                    variant={popular ? 'primary' : 'outline'}
                    onClick={() => pickPlan(tier.code)}
                  >
                    {tier.ctaLabel}
                  </Button>
                </div>

                <p className="mt-4 min-h-10 text-sm font-medium text-foreground">{tier.tagline}</p>
              </div>

              <div className="mt-4 flex items-center gap-2 border-y border-line py-3 text-sm font-medium text-foreground">
                <Check aria-hidden className="size-4 shrink-0 text-primary" />
                <span>{tier.volumeLine}</span>
              </div>

              <div className="mt-4 flex-1">
                <p className="text-sm font-semibold text-foreground">{tier.inheritsLabel}</p>
                <ul className="mt-3 space-y-2.5 text-sm text-muted">
                  {tier.features.map((feat) => (
                    <li key={feat.text} className="flex items-start gap-2">
                      <Check aria-hidden className="mt-0.5 size-4 shrink-0 text-primary" />
                      <span className="leading-snug text-foreground/90">
                        {feat.text}
                        {feat.badge && (
                          <span className="ms-1.5 inline-block rounded-md bg-primary-subtle px-1.5 py-0.5 text-[10px] font-semibold text-primary">
                            {feat.badge}
                          </span>
                        )}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
      </div>

      <p className="mt-8 text-center text-xs text-muted">
        * Local taxes (VAT, GST, etc.) will be charged in addition to the prices mentioned.
      </p>
    </section>
  );
}
