import { Mail, Phone } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Form, FormField } from '@/components/form';
import { AppLogo } from '@/components/layout/logo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox, Dropdown, EmailInput, Input, PasswordInput, PhoneInput } from '@/components/ui/fields';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';
import { INDIAN_STATES, INDUSTRY_OPTIONS, PRICING_TIERS, type BillingCycle, type PlanCode } from '../data/plans';
import { saasFlowStore } from '../store/saas-flow.store';

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  industry: string | null;
  phone: string;
  state: string | null;
  terms: boolean;
}

export function SignupPage() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const rawPlan = params.get('plan');
  const rawBilling = params.get('billing');

  const planCode: PlanCode =
    rawPlan === 'free' || rawPlan === 'standard' || rawPlan === 'professional' || rawPlan === 'premium'
      ? rawPlan
      : 'professional';
  const billing: BillingCycle = rawBilling === 'monthly' ? 'monthly' : 'yearly';
  const plan = PRICING_TIERS.find((p) => p.code === planCode) ?? PRICING_TIERS[2]!;
  const price = billing === 'yearly' ? plan.yearlyPrice : plan.monthlyPrice;

  const existing = saasFlowStore.getState().account;
  const form = useForm<SignupFormValues>({
    defaultValues: {
      name: existing?.name ?? '',
      email: existing?.email ?? '',
      password: '',
      industry: existing?.industry ?? null,
      phone: existing?.phone ?? '+91',
      state: existing?.state ?? 'Tamil Nadu',
      terms: false,
    },
  });

  const submit = async (values: SignupFormValues) => {
    saasFlowStore.startSignup({
      name: values.name.trim(),
      email: values.email.trim().toLowerCase(),
      industry: values.industry ?? 'general',
      phone: values.phone,
      state: values.state ?? 'Tamil Nadu',
      plan: planCode,
      billing,
    });
    await navigate(ROUTES.verifyEmail);
  };

  return (
    <div className="grid min-h-dvh grid-cols-1 bg-foreground lg:grid-cols-12">
      <aside className="flex flex-col justify-between px-6 py-10 text-surface sm:px-10 lg:col-span-5 lg:px-14 lg:py-14">
        <div>
          <Link to={ROUTES.home} className="inline-block">
            <AppLogo inverted />
          </Link>

          <h1 className="mt-10 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Start your POS journey today.
          </h1>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-surface/75 sm:text-base">
            Running your business is easier with Retovix POS. Manage billing, inventory, payments, and daily operations, all from one place.
          </p>

          <div className="mt-8 rounded-md border border-surface/15 bg-surface/5 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wider text-surface/70 uppercase">Selected plan</span>
              <Link to={ROUTES.pricing} className="text-xs font-medium text-primary hover:underline">
                Change plan
              </Link>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span className="text-base font-bold text-surface">{plan.name}</span>
              <Badge variant="primary" size="sm">
                {price === 0 ? 'Free forever' : '15-day free trial'}
              </Badge>
            </div>
            <p className="mt-1 text-xs text-surface/70">
              {price === 0
                ? '₹0 /location/month'
                : `₹${price.toLocaleString('en-IN')} /location/month billed ${billing === 'yearly' ? 'annually' : 'monthly'} after trial`}
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-surface/15 pt-6">
          <p className="text-sm font-semibold text-surface">Need assistance?</p>
          <div className="mt-3 flex flex-wrap gap-5 text-xs text-surface/80">
            <span className="inline-flex items-center gap-2">
              <Phone aria-hidden className="size-3.5 text-primary" /> 1800 102 9944
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail aria-hidden className="size-3.5 text-primary" /> support@retovix.com
            </span>
          </div>
        </div>
      </aside>

      <main className="flex items-center justify-center px-4 py-8 sm:px-8 lg:col-span-7 lg:py-12">
        <div className="w-full max-w-[460px] rounded-md border border-line bg-surface p-6 sm:p-8">
          <div className="text-center">
            <h2 className="text-xl font-bold text-foreground">
              {planCode === 'free' ? 'Create your free Retovix POS account.' : 'Get started with your 15-day free trial.'}
            </h2>
            <p className="mt-1 text-sm text-muted">No credit card needed.</p>
          </div>

          <Form form={form} onSubmit={submit} className="mt-6 gap-3.5">
            <FormField
              control={form.control}
              name="name"
              rules={{ required: 'Enter your name' }}
              render={(field) => <Input {...field} label="Full name" placeholder="Name" autoComplete="name" required />}
            />

            <FormField
              control={form.control}
              name="email"
              rules={{
                required: 'Enter your email address',
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
              }}
              render={(field) => <EmailInput {...field} showIcon clearable label="Email" placeholder="you@company.com" required />}
            />

            <FormField
              control={form.control}
              name="password"
              rules={{
                required: 'Enter a password',
                minLength: { value: 8, message: 'Use at least 8 characters' },
              }}
              render={(field) => (
                <PasswordInput
                  {...field}
                  showIcon
                  clearable
                  label="Password"
                  placeholder="Password"
                  autoComplete="new-password"
                  showStrength
                  required
                />
              )}
            />

            <FormField
              control={form.control}
              name="industry"
              rules={{ required: 'Select your industry' }}
              render={(field) => (
                <Dropdown
                  {...field}
                  label="Industry"
                  options={INDUSTRY_OPTIONS}
                  placeholder="Select your industry"
                  required
                />
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              rules={{ required: 'Enter your mobile number' }}
              render={(field) => <PhoneInput {...field} label="Mobile number" defaultCountry="IN" clearable required />}
            />

            <FormField
              control={form.control}
              name="state"
              rules={{ required: 'Select your state or union territory' }}
              render={(field) => (
                <Dropdown
                  {...field}
                  label="State / Union Territory"
                  options={INDIAN_STATES}
                  placeholder="Select state"
                  searchable
                  required
                />
              )}
            />

            <FormField
              control={form.control}
              name="terms"
              rules={{ validate: (v) => v || 'Accept the Terms of Service and Privacy Policy' }}
              render={(field) => (
                <Checkbox {...field} label="I agree to the Terms of Service and Privacy Policy." required />
              )}
            />

            <p className="text-[11px] text-muted">
              Your data will be stored in the <span className="font-semibold text-foreground">INDIA</span> data center.
            </p>

            <Button type="submit" fullWidth size="lg" className="font-semibold tracking-wide uppercase">
              Sign up for free
            </Button>
          </Form>

          <p className="mt-5 text-center text-xs text-muted">
            Already have an account?{' '}
            <a href={`${env.appUrl}/login`} className="font-medium text-primary hover:underline">
              Sign in
            </a>
          </p>
        </div>
      </main>
    </div>
  );
}
