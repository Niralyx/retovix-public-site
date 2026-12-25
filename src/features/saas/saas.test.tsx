import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { PricingSection } from './components/PricingSection';
import { WorkflowShowcase } from './components/WorkflowShowcase';
import { INCLUDED } from './data/plans';

vi.mock('@/features/auth', () => ({ useAuth: () => ({ status: 'signedOut' }) }));

it('shows the price for the chosen billing, and one list for every plan', async () => {
  render(<MemoryRouter><PricingSection /></MemoryRouter>);
  expect(screen.getByText('₹1,299')).toBeVisible();
  await userEvent.click(screen.getByRole('switch'));
  expect(screen.getByText('₹1,599')).toBeVisible();
  const list = screen.getByRole('heading', { name: 'Every plan includes' }).nextElementSibling as HTMLElement;
  expect(within(list).getAllByRole('listitem').map((item) => item.textContent)).toEqual(INCLUDED);
});

it('switches between the parts of the product', async () => {
  render(<WorkflowShowcase />);
  await userEvent.click(screen.getByRole('button', { name: 'Registers' }));
  expect(screen.getByRole('heading', { name: 'Every drawer closes with counted cash' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Billing' })).toHaveAttribute('aria-pressed', 'false');
});
