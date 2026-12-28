import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { expect, it, vi } from 'vitest';
import { PricingSection } from './components/PricingSection';
import { TryCounter } from './components/TryCounter';
import { WorkflowShowcase } from './components/WorkflowShowcase';
import { INCLUDED, PRICING_TIERS } from './data/plans';

vi.mock('@/features/auth', () => ({ useAuth: () => ({ status: 'signedOut' }) }));

it('shows the price for the chosen billing, what each plan gives, and what all have', async () => {
  render(<MemoryRouter><PricingSection /></MemoryRouter>);
  expect(screen.getByText('₹1,299')).toBeVisible();
  await userEvent.click(screen.getByRole('switch'));
  expect(screen.getByText('₹1,599')).toBeVisible();
  for (const { name, points } of PRICING_TIERS) {
    const plan = screen.getByRole('heading', { name }).closest('li') as HTMLElement;
    expect(within(plan).getAllByRole('listitem').map((item) => item.textContent)).toEqual(points);
  }
  const list = screen.getByRole('heading', { name: 'Every plan includes' }).nextElementSibling as HTMLElement;
  expect(within(list).getAllByRole('listitem').map((item) => item.textContent)).toEqual(INCLUDED);
});

it('switches between the parts of the product', async () => {
  render(<WorkflowShowcase />);
  await userEvent.click(screen.getByRole('button', { name: 'Registers' }));
  expect(screen.getByRole('heading', { name: 'Every drawer closes with counted cash' })).toBeVisible();
  expect(screen.getByRole('button', { name: 'Billing' })).toHaveAttribute('aria-pressed', 'false');
});

it('writes a bill from the items that are tapped', async () => {
  render(<TryCounter />);
  expect(screen.getByRole('status')).toHaveTextContent('₹370.00');
  await userEvent.click(screen.getByRole('button', { name: /^Notebook/ }));
  await userEvent.click(screen.getByRole('button', { name: 'One Filter Coffee 250 g less' }));
  expect(screen.getByRole('status')).toHaveTextContent('₹185.00');
  expect(screen.getByText('₹6.19')).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Next customer' }));
  expect(screen.getByText('Tap an item to start a bill.')).toBeVisible();
});
