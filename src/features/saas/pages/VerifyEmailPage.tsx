import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Form, FormField } from '@/components/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/fields';
import { toast } from '@/components/ui/toast';
import { env } from '@/config/env';
import { ROUTES } from '@/config/routes';
import { AuthSplitLayout } from '../components/AuthSplitLayout';
import { saasFlowStore } from '../store/saas-flow.store';

const RESEND_SECONDS = 60;

export function VerifyEmailPage() {
  const navigate = useNavigate();
  const account = saasFlowStore.getState().account;
  const [wait, setWait] = useState(RESEND_SECONDS);
  const form = useForm({ defaultValues: { code: '' } });

  useEffect(() => {
    if (wait <= 0) return;
    const timer = setInterval(() => setWait((s) => s - 1), 1000);
    return () => clearInterval(timer);
  }, [wait]);

  if (!account) return <Navigate to={ROUTES.signup} replace />;

  const submit = async () => {
    saasFlowStore.markEmailVerified();
    toast.success('Email verified. Now set up your business profile.');
    await navigate(ROUTES.setupBusiness);
  };

  const resend = () => {
    setWait(RESEND_SECONDS);
    toast.success(`OTP sent to ${account.email}`);
  };

  return (
    <AuthSplitLayout
      planCode={account.plan}
      billing={account.billing}
      belowCard={
        <p className="text-xs text-surface/80">
          Have a Retovix POS Account?{' '}
          <a href={`${env.appUrl}/login`} className="font-semibold text-primary hover:underline uppercase">
            Sign in
          </a>
        </p>
      }
    >
      <div className="py-1">
        <h2 className="text-lg font-bold text-foreground">Verify your sign-up</h2>
        <p className="mt-1 text-xs text-muted">
          Enter the one-time password sent to your email address.
        </p>

        <div className="mt-4 flex items-center justify-between gap-3 text-sm">
          <span className="truncate font-medium text-foreground">{account.email}</span>
          <Link to={ROUTES.signup} className="shrink-0 font-medium text-foreground underline hover:text-primary">
            Change
          </Link>
        </div>

        <Form form={form} onSubmit={submit} className="mt-3 gap-3">
          <FormField
            control={form.control}
            name="code"
            rules={{
              required: 'Enter the 6-digit OTP',
              pattern: { value: /^\d{6}$/, message: 'Enter the 6-digit code' },
            }}
            render={(field) => (
              <Input
                {...field}
                label="Verification code"
                hideLabel
                placeholder="Enter OTP"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                onChange={(e) => field.onChange(e.target.value.replace(/\D/g, '').slice(0, 6))}
                required
              />
            )}
          />

          <div className="-mt-1">
            <Button
              type="button"
              variant="link"
              size="sm"
              disabled={wait > 0}
              onClick={resend}
              className="h-auto p-0 text-xs font-medium text-muted underline disabled:no-underline"
            >
              {wait > 0 ? `Resend in ${wait}s` : 'Resend OTP'}
            </Button>
          </div>

          <Button type="submit" fullWidth size="md" className="font-semibold tracking-wide uppercase">
            Verify
          </Button>
        </Form>

        <p className="mt-4 text-xs text-foreground">
          OTP sent to <span className="font-medium">{account.email}</span>
        </p>
        <p className="mt-1 text-[11px] text-muted">
          Preview: enter any 6 digits (e.g. 123456) to continue.
        </p>
      </div>
    </AuthSplitLayout>
  );
}
