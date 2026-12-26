/**
 * The company behind the site, for Terms, Privacy and Contact. An empty value shows as a gap on the pages,
 * and `npm run build:live` stops until all but the optional ones are filled.
 */
export const company = {
  email: 'support@retovix.com',
  /** As registered, for example with "Private Limited". */
  legalName: '',
  /** Registered address, in one line. */
  address: '',
  /** Optional. With country code. */
  phone: '',
  /** Name of the person who answers complaints about personal data. */
  grievanceOfficer: '',
  /** City whose courts decide disputes. */
  courtsCity: '',
  /** Who runs the servers, database, email and backups for us, and in which countries. */
  serviceProviders: '',
  /** One or two sentences: when a paid plan is paid back. */
  refundRule: '',
  /** For example "1 February 2027". Fill it last, after a lawyer has checked both texts. */
  effectiveFrom: '',
};
export const isDraft = !company.effectiveFrom;
