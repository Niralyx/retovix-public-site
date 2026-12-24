import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Form, FormField } from '@/components/form';
import { AppLogo } from '@/components/layout/logo';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { OtpInput } from '@/components/ui/fields';
import { toast } from '@/components/ui/toast';
import { ROUTES } from '@/config/routes';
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
    toast.success(`New verification code sent to ${account.email}`);
  };

  return (
    <div className="relative flex min-h-dvh flex-col items-center justify-start overflow-x-hidden bg-page px-4 pt-[12vh] pb-10 sm:px-6">
      <img
        src="/images/auth-top-bg.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-1/2 z-0 max-h-[24vh] w-full min-w-[960px] -translate-x-1/2 select-none object-cover object-top"
      />
      <img
        src="/images/auth-street-bg.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/2 z-0 max-h-[26vh] w-full min-w-[960px] -translate-x-1/2 select-none object-cover object-bottom"
      />

      <div className="relative z-10 w-full max-w-[420px] rounded-md border border-line bg-surface p-6 sm:p-7">
        <div className="mb-3">
          <Link to={ROUTES.home}>
            <AppLogo />
          </Link>
        </div>

        <h1 className="text-xl font-bold text-foreground">Verify your email</h1>
        <p className="mt-1 text-sm text-muted">
          Enter the 6-digit verification code sent to <span className="font-medium text-foreground">{account.email}</span>.
        </p>

        <div className="mt-4">
          <Alert variant="info">
            UI preview: enter any 6 digits (for example <span className="font-mono font-semibold">123456</span>) to verify your email.
          </Alert>
        </div>

        <Form form={form} onSubmit={submit} className="mt-5 gap-4">
          <FormField
            control={form.control}
            name="code"
            rules={{
              required: 'Enter the 6-digit code',
              minLength: { value: 6, message: 'Enter all 6 digits' },
            }}
            render={(field) => <OtpInput {...field} label="Verification code" length={6} required />}
          />

          <Button type="submit" fullWidth size="lg">
            Verify &amp; continue
          </Button>
        </Form>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <Button type="button" variant="link" size="sm" disabled={wait > 0} onClick={resend}>
            {wait > 0 ? `Resend code in ${wait}s` : 'Resend code'}
          </Button>
          <Link to={ROUTES.signup} className="font-medium text-primary hover:underline">
            Change email
          </Link>
        </div>
      </div>
    </div>
  );
}
