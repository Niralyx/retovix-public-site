import { Link } from 'react-router-dom';
import { ButtonLink } from '@/components/ui/button';
import { company, isSample } from '@/config/company';
import { ROUTES } from '@/config/routes';
import { SiteFooter } from '@/features/saas/components/SiteFooter';
import { SiteHeader } from '@/features/saas/components/SiteHeader';
import { Fill, MailLink } from './LegalPage';

const TOPICS = [
  { title: 'Help with your shop', text: 'Tell us the name of your business, what you wanted to do and what happened. A picture of the screen helps.', subject: 'Help with my shop', button: 'Ask for Help' },
  { title: 'Plans and payment', text: 'Continue after your trial, change a paid plan, or ask about the price for several stores.', subject: 'Question about plans', button: 'Ask about Plans' },
  { title: 'Your personal data', text: 'Ask for a copy, a correction or the deletion of your data.', subject: 'My personal data', button: 'Write about Your Data' },
];

/** Opens the visitor's own email program: there is no form that could lose a message. */
export function ContactPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface text-foreground">
      <title>Contact · Retovix POS</title>
      <SiteHeader />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-12 sm:px-6 lg:py-16">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Contact us</h1>
        <p className="mt-3 max-w-2xl text-muted">Write to <MailLink />{company.phone && <> or call <a href={`tel:${company.phone.replace(/[^\d+]/g, '')}`} className="font-medium text-primary underline underline-offset-2">{company.phone}</a></>}. Never send us your password or a sign-in code.</p>
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {TOPICS.map(({ title, text, subject, button }) => (
            <li key={title} className="flex flex-col items-start justify-between gap-4 py-6 md:flex-row md:items-center">
              <div className="max-w-2xl"><h2 className="text-lg font-semibold">{title}</h2><p className="mt-1 text-muted">{text}</p></div>
              <ButtonLink look="outline" className="shrink-0" to={`mailto:${company.email}?subject=${encodeURIComponent(subject)}`}>{button}</ButtonLink>
            </li>
          ))}
        </ul>
        <section aria-labelledby="company" className="mt-10 text-sm">
          <h2 id="company" className="font-semibold">Company</h2>
          <p className="mt-1 text-muted"><Fill value={company.legalName} name="legal name of the company" />, <Fill value={company.address} name="registered address" />{isSample && ' (sample details, not real ones)'}</p>
          <p className="mt-3 flex gap-4"><Link to={ROUTES.terms} className="text-primary underline underline-offset-2">Terms of Service</Link><Link to={ROUTES.privacy} className="text-primary underline underline-offset-2">Privacy Policy</Link></p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
