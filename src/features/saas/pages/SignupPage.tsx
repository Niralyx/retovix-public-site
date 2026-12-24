import { Check, Mail, Phone } from 'lucide-react';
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
    <div className="flex min-h-dvh flex-col">
      <div className="flex flex-1 items-center overflow-x-auto bg-foreground px-4 py-4 sm:px-6 md:py-3">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-6 sm:min-w-[740px] sm:grid-cols-12 sm:gap-8 lg:gap-10">
        <aside className="flex flex-col justify-center text-surface sm:col-span-6">
          <Link to={ROUTES.home} className="inline-block w-fit">
            <AppLogo inverted />
          </Link>

          <h1 className="mt-5 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl lg:leading-[1.12]">
            Start your POS journey today.
          </h1>
          <p className="mt-3 max-w-lg text-sm leading-relaxed text-surface/80 sm:text-base">
            Running your business is easier with Retovix POS. Manage billing, inventory, payments, and daily operations, all from one place.
          </p>

          <ul className="mt-4 space-y-2 text-sm text-surface/85">
            <li className="flex items-center gap-2.5">
              <Check aria-hidden className="size-4 shrink-0 text-primary" />
              <span>Dedicated private database provisioned in under 60 seconds</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check aria-hidden className="size-4 shrink-0 text-primary" />
              <span>Fast barcode POS, stock transfers, GST invoices &amp; custom SMTP</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Check aria-hidden className="size-4 shrink-0 text-primary" />
              <span>Full 15-day free trial with zero credit card required</span>
            </li>
          </ul>

          <div className="mt-5 max-w-md rounded-md border border-surface/15 bg-surface/5 px-4 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold tracking-wider text-surface/70 uppercase">Selected plan</span>
              <Link to={ROUTES.pricing} className="text-xs font-medium text-primary hover:underline">
                Change plan
              </Link>
            </div>
            <div className="mt-1.5 flex flex-wrap items-center gap-2">
              <span className="text-base font-bold text-surface">{plan.name}</span>
              <Badge variant="primary" size="sm">15-day free trial</Badge>
            </div>
            <p className="mt-0.5 text-xs text-surface/75">
              {price === 0
                ? '15-day trial included · ₹0 /location/month'
                : `15-day trial included · ₹${price.toLocaleString('en-IN')} /location/month billed ${billing === 'yearly' ? 'annually' : 'monthly'}`}
            </p>
          </div>

          <div className="mt-5 max-w-md border-t border-surface/15 pt-4">
            <p className="text-sm font-semibold text-surface">Need assistance?</p>
            <div className="mt-2 flex flex-wrap gap-6 text-sm text-surface/85">
              <span className="inline-flex items-center gap-2">
                <Phone aria-hidden className="size-4 text-primary" /> 1800 102 9944
              </span>
              <span className="inline-flex items-center gap-2">
                <Mail aria-hidden className="size-4 text-primary" /> support@retovix.com
              </span>
            </div>
          </div>
        </aside>

        <main className="flex justify-center sm:col-span-6 sm:justify-end">
          <div className="w-full max-w-[460px] rounded-md border border-line bg-surface p-5 sm:px-6 sm:py-4">
            <div className="text-center">
              <h2 className="text-xl font-bold text-foreground">
                Get started with your 15-day free trial.
              </h2>
              <p className="mt-0.5 text-xs text-muted">No credit card needed.</p>
            </div>

            <Form form={form} onSubmit={submit} className="mt-3.5 gap-2">
              <FormField
                control={form.control}
                name="name"
                rules={{ required: 'Enter your name' }}
                render={(field) => (
                  <Input {...field} label="Full name" hideLabel placeholder="Name" autoComplete="name" required />
                )}
              />

              <FormField
                control={form.control}
                name="email"
                rules={{
                  required: 'Enter your email address',
                  pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
                }}
                render={(field) => (
                  <EmailInput {...field} showIcon clearable label="Email" hideLabel placeholder="you@company.com" required />
                )}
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
                    hideLabel
                    placeholder="Password"
                    autoComplete="new-password"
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
                    hideLabel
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
                render={(field) => (
                  <PhoneInput
                    {...field}
                    label="Mobile number"
                    hideLabel
                    placeholder="Mobile"
                    defaultCountry="IN"
                    clearable
                    required
                  />
                )}
              />

              <FormField
                control={form.control}
                name="state"
                rules={{ required: 'Select your state or union territory' }}
                render={(field) => (
                  <Dropdown
                    {...field}
                    label="State / Union Territory"
                    hideLabel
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

              <Button type="submit" fullWidth size="md" className="mt-1 font-semibold tracking-wide uppercase">
                Sign up for free
              </Button>
            </Form>

            <p className="mt-3 text-center text-xs text-muted">
              Already have an account?{' '}
              <a href={`${env.appUrl}/login`} className="font-medium text-primary hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </main>
        </div>
      </div>

      <footer className="border-t border-line bg-surface px-4 py-2.5 sm:px-8">
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <div className="flex items-center gap-3">
            <Link to={ROUTES.pricing} className="hover:text-foreground hover:underline">
              Terms of service
            </Link>
            <span aria-hidden className="text-line">|</span>
            <Link to={ROUTES.pricing} className="hover:text-foreground hover:underline">
              Privacy Policy
            </Link>
          </div>
          <span>&copy; {new Date().getFullYear()}, Retovix Technologies Pvt. Ltd.</span>
        </div>
      </footer>
    </div>
  );
}
