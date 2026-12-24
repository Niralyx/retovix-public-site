import { Check, CheckCircle2, Database, Loader2, LogOut, Plus, Store, UtensilsCrossed } from 'lucide-react';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Form, FormField } from '@/components/form';
import { AppLogo } from '@/components/layout/logo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CountrySelect, CurrencySelect, DatePicker, Dropdown, Input, PhoneInput, TimezoneSelect } from '@/components/ui/fields';
import { Progress } from '@/components/ui/loader';
import { appConfig } from '@/config/app.config';
import { ROUTES } from '@/config/routes';
import { cn } from '@/lib/cn';
import { todayIso } from '@/utils/date';
import { BUSINESS_TYPES_BY_VERTICAL, INDIAN_STATES } from '../data/plans';
import { saasFlowStore } from '../store/saas-flow.store';

const SIDEBAR_CAPABILITIES = [
  'Inventory Management',
  'Sales & Customer Management',
  'Purchase & Vendor Management',
  'Item Serial & Batch tracking',
  'Delivery Management',
  'Multi Location management',
  'Session & Cash tracking',
  'Reports & Dashboards',
  'Counter billing apps for Windows, iOS & Android',
  'Unlimited POS transactions',
  'Offline Billing',
  'Online Store',
];

const PROVISIONING_STAGES = [
  'Reserving unique tenant workspace slug',
  'Provisioning isolated tenant database & collections',
  'Seeding branches, tax rates, units, and vertical modules',
  'Generating your tenant dashboard URL',
];

interface BusinessProfileValues {
  vertical: 'retail' | 'restaurant';
  businessName: string;
  phone: string;
  businessType: string | null;
  country: string | null;
  state: string | null;
  gstin: string;
  street: string;
  city: string;
  postalCode: string;
  timezone: string | null;
  currency: string | null;
  inventoryStartDate: string;
}

export function BusinessSetupPage() {
  const navigate = useNavigate();
  const state = saasFlowStore.getState();
  const account = state.account;
  const [showAddress, setShowAddress] = useState(false);
  const [provisioningStep, setProvisioningStep] = useState<number | null>(null);

  const form = useForm<BusinessProfileValues>({
    defaultValues: {
      vertical: account?.industry === 'restaurant' ? 'restaurant' : 'retail',
      businessName: '',
      phone: account?.phone ?? '+91',
      businessType: account?.industry || null,
      country: appConfig.country,
      state: account?.state ?? 'Tamil Nadu',
      gstin: '',
      street: '',
      city: '',
      postalCode: '',
      timezone: 'Asia/Kolkata',
      currency: appConfig.currency,
      inventoryStartDate: todayIso(),
    },
  });

  const vertical = useWatch({ control: form.control, name: 'vertical' });
  const currency = useWatch({ control: form.control, name: 'currency' });
  const timezone = useWatch({ control: form.control, name: 'timezone' });

  if (!account) return <Navigate to={ROUTES.signup} replace />;
  if (!account.verified) return <Navigate to={ROUTES.verifyEmail} replace />;

  const businessTypeOptions = [...BUSINESS_TYPES_BY_VERTICAL[vertical]];

  const handleSignOut = () => {
    saasFlowStore.signOut();
    void navigate(ROUTES.home);
  };

  const submit = async (values: BusinessProfileValues) => {
    await saasFlowStore.provisionWithProgress(
      {
        vertical: values.vertical,
        businessName: values.businessName,
        phone: values.phone,
        businessType: values.businessType ?? 'general',
        country: values.country ?? 'IN',
        state: values.state ?? 'Tamil Nadu',
        gstin: values.gstin.trim() || undefined,
        currency: values.currency ?? 'INR',
        timezone: values.timezone ?? 'Asia/Kolkata',
        inventoryStartDate: values.inventoryStartDate,
      },
      setProvisioningStep,
    );
    await navigate(ROUTES.organizations);
  };

  const initials = account.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="flex min-h-dvh flex-col bg-surface lg:flex-row">
      <aside className="flex w-full shrink-0 flex-col justify-between bg-foreground px-6 py-7 text-surface lg:w-[290px]">
        <div>
          <Link to={ROUTES.home} className="inline-block">
            <AppLogo inverted />
          </Link>

          <p className="mt-7 text-xs font-semibold tracking-wide text-surface/90">
            What can Retovix POS help you with?
          </p>

          <ul className="mt-4 space-y-2.5 text-xs text-surface/80">
            {SIDEBAR_CAPABILITIES.map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <span aria-hidden className="mt-1 size-1.5 shrink-0 rotate-45 bg-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 flex items-center gap-3 border-t border-surface/15 pt-5">
          <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-on-primary">
            {initials || 'U'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-surface">{account.name}</p>
            <p className="truncate text-[11px] text-surface/70">{account.email}</p>
            <Button
              type="button"
              variant="link"
              size="sm"
              leftIcon={LogOut}
              onClick={handleSignOut}
              className="mt-0.5 h-auto p-0 text-[11px] font-medium text-primary hover:text-surface"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </aside>

      <main className="flex-1 bg-surface px-4 py-8 sm:px-10 lg:px-14">
        <div className="max-w-3xl">
          <div>
            <h1 className="text-xl font-bold text-foreground sm:text-2xl">Set up your Business profile</h1>
            <div className="mt-2 h-0.5 w-10 bg-primary" />
          </div>

          {provisioningStep !== null ? (
            <div className="mt-8 rounded-md border border-line bg-page p-6">
              <div className="flex items-center gap-2.5">
                <Database aria-hidden className="size-5 text-primary" />
                <h2 className="text-base font-semibold text-foreground">Creating your Retovix tenant workspace...</h2>
              </div>
              <div className="mt-4">
                <Progress
                  label={PROVISIONING_STAGES[provisioningStep - 1] ?? 'Finalizing workspace'}
                  value={Math.round((provisioningStep / PROVISIONING_STAGES.length) * 100)}
                  showValue
                />
              </div>
              <ul className="mt-5 space-y-2.5">
                {PROVISIONING_STAGES.map((label, idx) => {
                  const stepNo = idx + 1;
                  const done = stepNo < provisioningStep;
                  const active = stepNo === provisioningStep;
                  return (
                    <li
                      key={label}
                      className={cn(
                        'flex items-center gap-2.5 rounded-md border px-3.5 py-2.5 text-sm',
                        active ? 'border-primary bg-surface font-medium text-foreground' : 'border-line bg-surface text-muted',
                      )}
                    >
                      {done ? (
                        <CheckCircle2 aria-hidden className="size-4 shrink-0 text-success" />
                      ) : (
                        <Loader2 aria-hidden className={cn('size-4 shrink-0', active ? 'animate-spin text-primary' : 'text-muted')} />
                      )}
                      <span>{label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <Form form={form} onSubmit={submit} className="mt-7 gap-5">
              <div>
                <p className="mb-2.5 text-sm font-medium text-foreground">
                  Business Vertical <span className="text-danger">*</span>
                </p>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {[
                    { id: 'retail' as const, label: 'Retail', icon: Store },
                    { id: 'restaurant' as const, label: 'Restaurant', icon: UtensilsCrossed },
                  ].map((item) => {
                    const selected = vertical === item.id;
                    return (
                      <Button
                        key={item.id}
                        type="button"
                        variant="outline"
                        onClick={() => {
                          form.setValue('vertical', item.id);
                          form.setValue('businessType', null);
                        }}
                        className={cn(
                          'relative h-auto justify-between gap-3 px-4 py-4 text-left',
                          selected
                            ? 'border-primary bg-primary-subtle/50 font-semibold text-foreground hover:bg-primary-subtle/60'
                            : 'border-control-line bg-surface font-normal text-foreground hover:bg-subtle',
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span
                            className={cn(
                              'inline-flex size-5 items-center justify-center rounded-full border',
                              selected ? 'border-primary bg-primary text-on-primary' : 'border-control-line bg-surface text-muted',
                            )}
                          >
                            <Check aria-hidden className="size-3" />
                          </span>
                          <span className="text-sm">{item.label}</span>
                        </span>
                        <item.icon aria-hidden className={cn('size-6', selected ? 'text-primary' : 'text-muted')} />
                      </Button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <FormField
                  control={form.control}
                  name="businessName"
                  rules={{ required: 'Enter your business name' }}
                  render={(field) => (
                    <Input {...field} label="Business Name" placeholder="e.g. Siva Store" required />
                  )}
                />
                <FormField
                  control={form.control}
                  name="phone"
                  rules={{ required: 'Enter a business phone number' }}
                  render={(field) => (
                    <PhoneInput {...field} label="Phone Number" placeholder="Enter your phone number" defaultCountry="IN" clearable required />
                  )}
                />
                <FormField
                  control={form.control}
                  name="businessType"
                  rules={{ required: 'Select your business type' }}
                  render={(field) => (
                    <Dropdown
                      {...field}
                      label="Business Type"
                      options={businessTypeOptions}
                      placeholder="Select your business type"
                      required
                    />
                  )}
                />
                <FormField
                  control={form.control}
                  name="country"
                  rules={{ required: 'Select country' }}
                  render={(field) => <CountrySelect {...field} label="Country" required />}
                />
                <FormField
                  control={form.control}
                  name="state"
                  rules={{ required: 'Select a State/Union Territory' }}
                  render={(field) => (
                    <Dropdown
                      {...field}
                      label="State/Union Territory"
                      options={INDIAN_STATES}
                      placeholder="Select a State/Territory"
                      searchable
                      required
                    />
                  )}
                />
                <FormField
                  control={form.control}
                  name="gstin"
                  render={(field) => (
                    <Input
                      {...field}
                      label="GSTIN Number"
                      optionalText="(Optional)"
                      placeholder="Enter a valid 15 digit GSTIN number"
                      maxLength={15}
                    />
                  )}
                />
              </div>

              <div>
                <Button
                  type="button"
                  variant="link"
                  size="sm"
                  leftIcon={Plus}
                  onClick={() => setShowAddress((v) => !v)}
                  className="px-0"
                >
                  {showAddress ? 'Hide Business Address' : 'Add Business Address'}
                </Button>
                {showAddress && (
                  <div className="mt-3 grid grid-cols-1 gap-3 rounded-md border border-line bg-page p-4 sm:grid-cols-3">
                    <FormField
                      control={form.control}
                      name="street"
                      render={(f) => <Input {...f} label="Street address" placeholder="42 Anna Salai" />}
                    />
                    <FormField
                      control={form.control}
                      name="city"
                      render={(f) => <Input {...f} label="City" placeholder="Chennai" />}
                    />
                    <FormField
                      control={form.control}
                      name="postalCode"
                      render={(f) => <Input {...f} label="Postal code" placeholder="600002" />}
                    />
                  </div>
                )}
              </div>

              <section className="border-t border-line pt-5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-semibold underline underline-offset-4 text-foreground">More Info</h2>
                  <Badge variant="neutral" size="sm">{account.plan.toUpperCase()} {account.plan === 'free' ? 'PLAN' : 'TRIAL'}</Badge>
                </div>

                <div className="mt-4 space-y-3 text-sm">
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:items-center">
                    <span className="text-muted">Language:</span>
                    <span className="font-medium text-foreground sm:col-span-2">English</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
                    <span className="text-muted">Time Zone:</span>
                    <div className="sm:col-span-2">
                      <FormField
                        control={form.control}
                        name="timezone"
                        render={(f) => <TimezoneSelect {...f} label="Time Zone" hideLabel />}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
                    <span className="text-muted">Base Currency:</span>
                    <div className="sm:col-span-2">
                      <FormField
                        control={form.control}
                        name="currency"
                        render={(f) => <CurrencySelect {...f} label="Base Currency" hideLabel />}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 gap-1 sm:grid-cols-3 sm:items-center">
                    <span className="text-muted">Fiscal Year:</span>
                    <span className="font-medium text-foreground sm:col-span-2">April - March</span>
                  </div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:items-center">
                    <span className="text-muted">
                      Inventory Start Date<span className="text-danger">*</span>:
                    </span>
                    <div className="max-w-xs sm:col-span-2">
                      <FormField
                        control={form.control}
                        name="inventoryStartDate"
                        rules={{ required: 'Select an inventory start date' }}
                        render={(f) => <DatePicker {...f} label="Inventory Start Date" hideLabel required />}
                      />
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs text-muted">
                  Defaults applied: <span className="font-medium text-foreground">{currency}</span> &middot; <span className="font-medium text-foreground">{timezone}</span>. You can update preferences from Settings anytime.
                </p>
              </section>

              <div className="pt-2">
                <Button type="submit" size="lg">
                  Get Started
                </Button>
              </div>
            </Form>
          )}
        </div>
      </main>
    </div>
  );
}
