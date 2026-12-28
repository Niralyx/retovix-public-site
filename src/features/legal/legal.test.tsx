import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { company, isSample } from '@/config/company';
import { ContactPage } from './ContactPage';
import { PrivacyPage } from './PrivacyPage';
import { TermsPage } from './TermsPage';

vi.mock('@/features/auth', () => ({ useAuth: () => ({ status: 'signedOut' }), AccountMenu: () => null }));

it.each([['Terms of Service', TermsPage], ['Privacy Policy', PrivacyPage]])('%s: every entry of the list leads to a section', (title, Page) => {
  render(<MemoryRouter><Page /></MemoryRouter>);
  expect(screen.getByRole('heading', { level: 1, name: title })).toBeVisible();
  const links = within(screen.getByRole('navigation', { name: 'On this page' })).getAllByRole('link');
  expect(links).toHaveLength(10);
  for (const link of links) expect(document.querySelector(link.getAttribute('href') ?? '')).toHaveTextContent(link.textContent);
});

it('shows a gap for company details that are missing, and says that it is a draft', () => {
  render(<MemoryRouter><TermsPage /></MemoryRouter>);
  expect(screen.queryAllByText('[legal name of the company]')).toHaveLength(company.legalName ? 0 : 1);
  expect(screen.queryAllByRole('note')).toHaveLength(company.effectiveFrom && !isSample ? 0 : 1);
});

it('never shows sample details as real ones', () => {
  render(<MemoryRouter><TermsPage /><ContactPage /></MemoryRouter>);
  expect(screen.queryAllByText(/samples, not real ones/)).toHaveLength(isSample ? 1 : 0);
  expect(screen.queryAllByText(/sample details, not real ones/)).toHaveLength(isSample ? 1 : 0);
});

it('writes to the support address with a subject', () => {
  render(<MemoryRouter><ContactPage /></MemoryRouter>);
  expect(screen.getByRole('link', { name: 'Ask for Help' })).toHaveAttribute('href', `mailto:${company.email}?subject=Help%20with%20my%20shop`);
});
