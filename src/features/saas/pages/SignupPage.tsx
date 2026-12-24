import { useForm } from 'react-hook-form';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Form, FormField } from '@/components/form';
import { Button } from '@/components/ui/button';
import { Checkbox, Dropdown, EmailInput, Input, PasswordInput, PhoneInput } from '@/components/ui/fields';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { INDIAN_STATES, INDUSTRY_OPTIONS, type BillingCycle, type PlanCode } from '../data/plans';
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
    <AuthSplitLayout planCode={planCode} billing={billing}>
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
    </AuthSplitLayout>
  );
}
