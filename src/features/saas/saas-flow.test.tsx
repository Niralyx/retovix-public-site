import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider, useLocation } from 'react-router-dom';
import { beforeEach, expect, it, vi } from 'vitest';
import { BusinessSetupPage } from './pages/BusinessSetupPage';
import { OrganizationsPage } from './pages/OrganizationsPage';
import { PricingPage } from './pages/PricingPage';
import { SignupPage } from './pages/SignupPage';
import { VerifyEmailPage } from './pages/VerifyEmailPage';
import { saasFlowStore } from './store/saas-flow.store';

vi.setConfig({ testTimeout: 30_000 });

beforeEach(() => {
  saasFlowStore.signOut();
});

function LocationSpy() {
  const { pathname, search } = useLocation();
  return <output data-testid="location">{pathname + search}</output>;
}

function start(initialEntry: string) {
  const router = createMemoryRouter(
    [
      { path: '/', element: <><LocationSpy /><PricingPage /></> },
      { path: '/pricing', element: <><LocationSpy /><PricingPage /></> },
      { path: '/signup', element: <><LocationSpy /><SignupPage /></> },
      { path: '/verify-email', element: <><LocationSpy /><VerifyEmailPage /></> },
      { path: '/setup-business', element: <><LocationSpy /><BusinessSetupPage /></> },
      { path: '/organizations', element: <><LocationSpy /><OrganizationsPage /></> },
    ],
    { initialEntries: [initialEntry] },
  );
  render(<RouterProvider router={router} />);
  return userEvent.setup();
}

it('walks from pricing -> signup -> verify email -> business setup -> tenant organizations with dashboard URL', async () => {
  const user = start('/pricing');

  expect(screen.getByText('PROFESSIONAL')).toBeVisible();
  const trialButtons = screen.getAllByRole('button', { name: 'START FREE TRIAL' });
  await user.click(trialButtons[1]!);

  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/signup?plan=professional&billing=yearly'));

  await user.type(screen.getByLabelText(/Full name/), 'Pandi Selvam');
  await user.type(screen.getByLabelText(/^Email/), 'pandi@sivamart.in');
  await user.type(screen.getByLabelText(/^Password/), 'StrongPass1!');
  await user.click(screen.getByRole('combobox', { name: /Industry/ }));
  await user.click(screen.getByRole('option', { name: 'Grocery & Mini Mart' }));
  await user.type(screen.getByLabelText(/Mobile number/), '9840112233');
  await user.click(screen.getByRole('checkbox'));
  await user.click(screen.getByRole('button', { name: /Sign up for free/i }));

  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/verify-email'));
  expect(screen.getByText('Verify your sign-up')).toBeVisible();
  expect(screen.getByText('Enter the one-time password sent to your email address.')).toBeVisible();
  expect(screen.getByText((_c, el) => el?.tagName === 'P' && el.textContent === 'OTP sent to pandi@sivamart.in')).toBeVisible();

  await user.type(screen.getByLabelText(/Verification code/), '123456');
  await user.click(screen.getByRole('button', { name: 'Verify' }));

  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/setup-business'));
  expect(screen.getByText('Set up your Business profile')).toBeVisible();

  await user.type(screen.getByLabelText(/Business Name/), 'Siva Mart');
  await user.click(screen.getByRole('button', { name: 'Get Started' }));

  await waitFor(() => expect(screen.getByTestId('location')).toHaveTextContent('/organizations'), { timeout: 5000 });
  expect(screen.getByText('Welcome Pandi Selvam,')).toBeVisible();
  expect(screen.getByText('Siva Mart')).toBeVisible();
  expect(screen.getByText('PROFESSIONAL TRIAL')).toBeVisible();
  expect(screen.getByRole('link', { name: /Go to Organization/i })).toHaveAttribute(
    'href',
    'http://localhost:5173/?tenant=siva-mart&name=Siva+Mart&plan=professional',
  );
});

it('shows 15-day free trial and signup footer for every chosen plan without data center notice', () => {
  start('/signup?plan=free&billing=yearly');
  expect(screen.getByText('Get started with your 15-day free trial.')).toBeVisible();
  expect(screen.getByText('No credit card needed.')).toBeVisible();
  expect(screen.queryByText(/INDIA data center/i)).toBeNull();
  expect(screen.getByRole('link', { name: 'Terms of service' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Privacy Policy' })).toBeVisible();
  expect(screen.getByText(/Retovix Technologies Pvt\. Ltd\./)).toBeVisible();
});
