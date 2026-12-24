import { ArrowLeft, Building2, Check, Copy, ExternalLink, Plus } from 'lucide-react';
import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { AppLogo } from '@/components/layout/logo';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';
import { ROUTES } from '@/config/routes';
import { saasFlowStore } from '../store/saas-flow.store';

export function OrganizationsPage() {
  const navigate = useNavigate();
  const { account, organizations } = saasFlowStore.getState();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!account) return <Navigate to={ROUTES.signup} replace />;
  if (organizations.length === 0) return <Navigate to={ROUTES.setupBusiness} replace />;

  const initials = account.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');

  const handleCopy = async (url: string, id: string) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      toast.success('Dashboard URL copied');
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2000);
    } catch {
      toast.error('Copy failed');
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col bg-page text-foreground">
      <img
        src="/images/auth-street-bg.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-1/2 z-0 max-h-[28vh] w-full min-w-[960px] -translate-x-1/2 select-none object-cover object-bottom opacity-90 md:left-0 md:translate-x-0"
      />

      <header className="relative z-10 border-b border-line bg-surface">
        <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to={ROUTES.home}>
            <AppLogo />
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-xs font-medium text-foreground">{account.email}</p>
              <Button
                type="button"
                variant="link"
                size="sm"
                onClick={() => {
                  saasFlowStore.signOut();
                  void navigate(ROUTES.home);
                }}
                className="h-auto p-0 text-xs text-muted hover:text-primary"
              >
                Sign Out
              </Button>
            </div>
            <div className="flex size-9 items-center justify-center rounded-full bg-foreground text-xs font-bold text-surface">
              {initials || 'U'}
            </div>
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto w-full max-w-4xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            leftIcon={ArrowLeft}
            onClick={() => void navigate(ROUTES.setupBusiness)}
          >
            Back
          </Button>
        </div>

        <section className="mt-4 rounded-md border border-line bg-surface p-6 sm:p-8">
          <h1 className="text-xl font-bold text-foreground sm:text-2xl">
            Welcome {account.name},
          </h1>
          <div className="mt-2 h-0.5 w-10 bg-primary" />

          <p className="mt-4 border-b border-line pb-4 text-sm text-muted">
            Your tenant workspace is ready. Open an organization below to launch its POS dashboard.
          </p>

          <div className="mt-5 space-y-4">
            {organizations.map((org) => (
              <article
                key={org.id}
                className="relative overflow-hidden rounded-md border border-line bg-surface p-5"
              >
                {org.isDefault && (
                  <span className="inline-block rounded-md bg-success px-2 py-0.5 text-[10px] font-bold tracking-wider text-surface uppercase">
                    DEFAULT
                  </span>
                )}

                <div className="mt-2 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
                  <div className="flex items-start gap-4">
                    <div className="flex size-14 shrink-0 items-center justify-center rounded-md border border-line bg-page">
                      <Building2 aria-hidden className="size-7 text-foreground" />
                    </div>

                    <div className="min-w-0 space-y-1 text-xs text-muted">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-bold text-foreground">{org.name}</h2>
                        <Badge variant="info" size="sm">{org.trialLabel}</Badge>
                      </div>
                      <p>Organization created on: <span className="font-medium text-foreground">{org.createdAt}</span></p>
                      <p>Organization ID: <span className="font-mono font-medium text-foreground">{org.orgId}</span></p>
                      <p>State: <span className="font-medium text-foreground">{org.state}</span></p>
                      <p>Country: <span className="font-medium text-foreground">{org.country}</span></p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <span>Dashboard URL:</span>
                        <a
                          href={org.dashboardUrl}
                          className="font-mono font-medium text-primary underline break-all"
                        >
                          {org.dashboardUrl}
                        </a>
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => void handleCopy(org.dashboardUrl, org.id)}
                          aria-label={`Copy URL for ${org.name}`}
                        >
                          {copiedId === org.id ? (
                            <Check aria-hidden className="size-3.5 text-success" />
                          ) : (
                            <Copy aria-hidden className="size-3.5" />
                          )}
                        </Button>
                      </div>
                      <p className="pt-0.5 text-foreground">
                        You are a <span className="font-semibold">{org.role}</span> in this store
                      </p>
                    </div>
                  </div>

                  <div className="shrink-0">
                    <a href={org.dashboardUrl}>
                      <Button variant="outline" rightIcon={ExternalLink}>
                        Go to Organization
                      </Button>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-line pt-4 text-sm text-muted">
            <span>Would you like to</span>
            <Link
              to={ROUTES.setupBusiness}
              className="inline-flex items-center gap-1 font-medium text-primary hover:underline"
            >
              <Plus aria-hidden className="size-3.5" />
              create a new organization
            </Link>
            <span>?</span>
          </div>
        </section>
      </main>
    </div>
  );
}
