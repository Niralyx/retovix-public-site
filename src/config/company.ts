/**
 * The company behind the site, for Terms, Privacy and Contact. An empty value shows as a gap on the pages,
 * and `npm run build:live` stops until all but the optional ones are filled and `isSample` is false.
 */
export const company = {
  email: 'support@retovix.com',
  /** As registered, for example with "Private Limited". */
  legalName: 'Sample Company Private Limited',
  /** Registered address, in one line. */
  address: '12 Sample Street, Chennai, Tamil Nadu 600001, India',
  /** Optional. With country code. */
  phone: '',
  /** Name of the person who answers complaints about personal data. */
  grievanceOfficer: 'Sample Officer',
  /** City whose courts decide disputes. */
  courtsCity: 'Chennai',
  /** Who runs the servers, database, email and backups for us, and in which countries. */
  serviceProviders: 'Sample Hosting (India), Sample Database (India), Sample Email (India) and Sample Backup (India).',
  /** One or two sentences: when a paid plan is paid back. */
  refundRule: 'You can ask for your money back within 7 days after the first payment for a plan. After that, a plan runs until the end of its paid month or year, and we do not pay back the rest.',
  /** For example "1 February 2027". Fill it last, after a lawyer has checked both texts. */
  effectiveFrom: '',
};
/** The details above are invented, to see the pages. Set this to false when every one of them is real. */
export const isSample = true;
export const isDraft = !company.effectiveFrom;
