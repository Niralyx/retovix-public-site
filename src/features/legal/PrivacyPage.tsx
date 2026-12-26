import { company } from '@/config/company';
import { Fill, LegalPage, MailLink, Points, type LegalSection } from './LegalPage';

const SECTIONS: LegalSection[] = [
  { id: 'who', title: 'Who is responsible', content: (
    <>
      <p><Fill value={company.legalName} name="legal name of the company" />, <Fill value={company.address} name="registered address" />, is responsible for the data of your Retovix account.</p>
      <p>For the data that a shop stores about its own customers and staff, the shop is responsible. We only handle it for the shop. If you are a customer of a shop, please ask that shop first.</p>
    </>
  ) },
  { id: 'what', title: 'What we store', content: (
    <Points items={[
      <><strong>Account:</strong> your name, email address and phone number, and when you accepted the terms. Your password is stored only in a form that cannot be read back.</>,
      <><strong>Business:</strong> name, type, address, phone, tax number, logo, stores, opening hours and plan.</>,
      <><strong>Shop:</strong> items, stock, bills, returns, payments and register cash. Of a payment we store the kind, amount and reference, never a card number.</>,
      <><strong>Customers of the shop:</strong> name, phone, address, tax number and what they bought, if the shop enters them.</>,
      <><strong>Staff:</strong> name, email address, role and stores, and who made a bill or change.</>,
      <><strong>Sign-ins:</strong> time, result, IP address and browser, to protect accounts.</>,
    ]} />
  ) },
  { id: 'why', title: 'Why we use it', content: (
    <>
      <Points items={['To run the service that you asked for.', 'To send emails you need, such as codes, invitations and notices about your plan.', 'To keep accounts safe and find errors.', 'To help you when you write to us.', 'To meet legal duties.']} />
      <p>We do not sell personal data, and we do not use it for advertising.</p>
    </>
  ) },
  { id: 'cookies', title: 'Cookies', content: (
    <p>We use one cookie. It keeps you signed in and is needed for the service. Your browser also keeps a bill that is not finished and the business you have open. We use no cookies for advertising or for following visitors.</p>
  ) },
  { id: 'share', title: 'Who else receives it', content: (
    <>
      <p>Our own team can see your business and contact details, stores, number of staff, plan and the time of your last sale, to run the service and help you.</p>
      <p>Companies that run servers, the database, emails and backups for us. They may use the data only for this work: <Fill value={company.serviceProviders} name="names and countries of the providers" /></p>
      <p>Authorities receive data only when the law requires it.</p>
    </>
  ) },
  { id: 'how-long', title: 'How long we keep it', content: (
    <Points items={[
      'Account and shop data: as long as you use Retovix POS.',
      'Sign-in records: 90 days.',
      'Invitations that nobody accepted: 30 days after they expire.',
      'After you ask us to delete your business: we delete it within 90 days, unless the law requires us to keep something longer.',
      'Backups: deleted data can remain in them for up to 30 more days.',
    ]} />
  ) },
  { id: 'safety', title: 'How we protect it', content: (
    <>
      <Points items={['Every business has a database of its own.', 'Connections are encrypted, and so are the backup files.', 'Every person sees only what their role allows.', 'Sign-in is blocked for a while after too many wrong passwords.']} />
      <p>No system is perfectly safe. If your data is affected by a security incident, we inform you and the authorities as the law requires.</p>
    </>
  ) },
  { id: 'rights', title: 'Your rights', content: (
    <>
      <p>You can ask us what we store about you, have it corrected or deleted, withdraw your consent, and name a person who may act for you. Deleting data that the service needs means that you can no longer use it.</p>
      <p>Write to <MailLink subject="My personal data" />. We may ask you to prove who you are.</p>
    </>
  ) },
  { id: 'children', title: 'Children', content: <p>Retovix POS is made for businesses. Accounts are only for people who are 18 or older.</p> },
  { id: 'complaints', title: 'Complaints and changes', content: (
    <>
      <p>Complaints about personal data are answered by <Fill value={company.grievanceOfficer} name="name of the grievance officer" />: <MailLink subject="Complaint about personal data" />. If the answer does not help, you can turn to the Data Protection Board of India.</p>
      <p>We tell you by email before an important change of this policy.</p>
    </>
  ) },
];

export const PrivacyPage = () => <LegalPage title="Privacy Policy" intro="What we store about you and your shop, why, and what you can ask for." sections={SECTIONS} />;
