import type { ReactNode } from 'react';
import { company, isDraft, isSample } from '@/config/company';
import { SiteFooter } from '@/features/saas/components/SiteFooter';
import { SiteHeader } from '@/features/saas/components/SiteHeader';

export interface LegalSection {
  id: string;
  title: string;
  content: ReactNode;
}

const link = 'rounded-md underline underline-offset-2 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus';

/** A value of `company`, or a visible gap. */
export const Fill = ({ value, name }: { value: string; name: string }) => (value ? <>{value}</> : <mark className="rounded-md bg-primary-subtle px-1 text-primary">[{name}]</mark>);

export const MailLink = ({ subject }: { subject?: string }) => (
  <a href={`mailto:${company.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ''}`} className={`font-medium break-words text-primary ${link}`}>{company.email}</a>
);

export const Points = ({ items }: { items: ReactNode[] }) => <ul className="list-disc space-y-1.5 ps-5">{items.map((item, i) => <li key={i}>{item}</li>)}</ul>;

/** Until the text is valid and the company details are real. */
export function DraftNote() {
  if (!isDraft && !isSample) return null;
  return (
    <p role="note" className="mt-6 max-w-2xl rounded-md border border-primary bg-primary-subtle px-4 py-3 text-sm font-medium">
      This is a draft. It is not valid yet.{isSample && ' The company details are samples, not real ones.'}
    </p>
  );
}

/** A long text with its list of sections. */
export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  return (
    <div className="flex min-h-dvh flex-col bg-surface text-foreground">
      <title>{`${title} · Retovix POS`}</title>
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:py-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-3 max-w-2xl text-muted">{intro}</p>
        <p className="mt-2 text-sm text-muted">Valid from <Fill value={company.effectiveFrom} name="date" /></p>
        <DraftNote />
        <div className="mt-10 grid items-start gap-10 lg:grid-cols-[16rem_minmax(0,42rem)] lg:gap-16">
          <nav aria-label="On this page" className="text-sm lg:sticky lg:top-24">
            <ol className="space-y-2">{sections.map(({ id, title: name }, i) => <li key={id}><a href={`#${id}`} className={link}>{i + 1}. {name}</a></li>)}</ol>
          </nav>
          <div className="space-y-10">
            {sections.map(({ id, title: name, content }, i) => (
              <section key={id} id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24">
                <h2 id={`${id}-title`} className="text-xl font-semibold">{i + 1}. {name}</h2>
                <div className="mt-3 space-y-3 leading-relaxed">{content}</div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
