import { Link } from 'react-router-dom';
import { company } from '@/config/company';
import { ROUTES } from '@/config/routes';
import { Fill, LegalPage, MailLink, Points, type LegalSection } from './LegalPage';

const link = 'font-medium text-primary underline underline-offset-2';

const SECTIONS: LegalSection[] = [
  { id: 'who', title: 'Who we are', content: (
    <>
      <p>Retovix POS is a service of <Fill value={company.legalName} name="legal name of the company" />, <Fill value={company.address} name="registered address" />. In these terms, “we” is this company and “you” is the business that uses Retovix POS and the people who use it for that business.</p>
      <p>By creating an account or accepting an invitation, you agree to these terms. If you do so for a business, you confirm that you may act for it.</p>
    </>
  ) },
  { id: 'account', title: 'Your account', content: (
    <Points items={[
      'You must be 18 or older, and your details must be correct.',
      'Keep your password secret. Give every person an own account, not a shared one.',
      'The owner decides who may use the shop and with which role, and is responsible for what these people do in it.',
      <>Tell us at once if somebody else may have used your account: <MailLink />.</>,
    ]} />
  ) },
  { id: 'price', title: 'Trial, plans and payment', content: (
    <>
      <Points items={[
        'A paid plan starts with a free trial of 15 days. You do not need a card for it.',
        'After the trial you can continue with a paid plan or change to the Free plan. We never charge you without your agreement.',
        'If you do neither, billing, items, stock and customers go on working, and you can download your data. Reports, import, new invitations and new stores wait until you have a paid plan. We tell the owner by email before the trial ends.',
        <>Paid plans are priced for each open store and for a month or a year. The prices are on the <Link to={ROUTES.pricing} className={link}>pricing page</Link>. Tax is added.</>,
        'A new or reopened store raises the price. You see the new price and accept it before the store is added.',
        'We tell you by email at least 30 days before a price rises. The new price applies from your next billing period.',
      ]} />
      <p>Refunds: <Fill value={company.refundRule} name="when a paid plan is paid back" /></p>
    </>
  ) },
  { id: 'use', title: 'What is not allowed', content: (
    <Points items={[
      'Using the service for something illegal, or for false bills or tax fraud.',
      'Trying to open the data of another business, or to get around the security.',
      'Disturbing the service, for example with harmful files or automatic mass requests.',
      'Reselling the service without our written agreement.',
    ]} />
  ) },
  { id: 'data', title: 'Your data', content: (
    <>
      <p>The data of your shop belongs to you. We use it only to run the service for you, to help you when you ask, and where the law requires it.</p>
      <p>You are responsible for having the right to store the data of your customers and staff, and for informing them. How we handle personal data is in the <Link to={ROUTES.privacy} className={link}>Privacy Policy</Link>.</p>
    </>
  ) },
  { id: 'tax', title: 'Bills and tax', content: (
    <p>Retovix POS calculates bills and tax from the prices, tax rates, HSN codes and GSTIN that you enter. Check that they are right for your business. You remain responsible for your bills, tax returns and the records that the law asks you to keep. We do not give tax or legal advice.</p>
  ) },
  { id: 'service', title: 'The service', content: (
    <>
      <p>We work to keep the service running and your data safe, but we cannot promise that it is never interrupted. Billing needs an internet connection.</p>
      <p>We improve the service all the time, so features can change. If we remove something important, we tell you in advance.</p>
    </>
  ) },
  { id: 'end', title: 'Suspending and ending', content: (
    <Points items={[
      <>You can stop at any time. Write to <MailLink subject="Close my account" /> from the owner’s email address.</>,
      'We may suspend a business that breaks these terms, does not pay, or puts others at risk. We tell the owner the reason. The data is kept while a business is suspended.',
      'The owner can download a copy of the shop’s data at any time, under Settings. Do this before you close the account. What happens to the data afterwards is in the Privacy Policy.',
    ]} />
  ) },
  { id: 'liability', title: 'Liability', content: (
    <>
      <p>As far as the law allows, we are not liable for indirect losses such as lost profit, and our total liability for a year is limited to what you paid us in the 12 months before the damage.</p>
      <p>Nothing in these terms limits rights that the law does not allow to be limited.</p>
    </>
  ) },
  { id: 'law', title: 'Changes and law', content: (
    <>
      <p>We tell you by email at least 30 days before an important change of these terms. If you do not agree, you can stop before it applies.</p>
      <p>The law of India applies. The courts in <Fill value={company.courtsCity} name="city" /> decide disputes.</p>
      <p>Questions: <MailLink subject="Question about the terms" /></p>
    </>
  ) },
];

export const TermsPage = () => <LegalPage title="Terms of Service" intro="The rules for using Retovix POS, in plain words." sections={SECTIONS} />;
