import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { appRoutes } from '@/app/router/app.routes';
// The route loads this page on demand, which takes longer the first time than the tests wait.
import '@/features/saas/pages/PricingPage';
import { session } from '@/services/session';
import { AuthProvider } from './index';

const APP = 'http://localhost:5173';
let signedIn: boolean;
let calls: string[];

beforeEach(() => {
  signedIn = true;
  calls = [];
  vi.stubGlobal('fetch', vi.fn(async (url: string) => {
    const path = new URL(url).pathname.replace('/api/organization', '');
    calls.push(path);
    if (path === '/auth/logout') signedIn = false;
    else if (!signedIn) return new Response(JSON.stringify({ success: false, code: 'UNAUTHENTICATED', message: 'Sign in.' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
    const data = path === '/account' ? { name: 'Asha Kumar', email: 'asha@example.com' } : { accessToken: 'token' };
    return new Response(JSON.stringify({ success: true, message: 'OK', data }), { headers: { 'Content-Type': 'application/json' } });
  }));
});
afterEach(() => {
  vi.useRealTimers();
  session.end();
  vi.unstubAllGlobals();
});

function start() {
  const router = createMemoryRouter(appRoutes, { initialEntries: ['/pricing'] });
  render(<AuthProvider><RouterProvider router={router} /></AuthProvider>);
}
const icon = () => screen.queryByRole('button', { name: 'Account of Asha Kumar' });

it('shows the profile icon while the session is valid, with links into the app', async () => {
  start();
  await waitFor(() => expect(icon()).toBeVisible());
  expect(screen.queryByText('Sign Up Now')).toBeNull();
  await userEvent.click(icon()!);
  expect(await screen.findByText('asha@example.com')).toBeVisible();
  expect(screen.getByRole('menuitem', { name: 'My organizations' })).toHaveAttribute('href', `${APP}/organizations`);
  await userEvent.click(screen.getByRole('menuitem', { name: 'Sign out' }));
  await waitFor(() => expect(icon()).toBeNull());
  expect(calls).toContain('/auth/logout');
  expect(screen.getAllByRole('link', { name: 'Sign in' })[0]).toHaveAttribute('href', `${APP}/organization/login`);
});

it('links sign-in and every plan to the app when nobody is signed in', async () => {
  signedIn = false;
  start();
  expect((await screen.findAllByRole('link', { name: 'Sign in' }))[0]).toHaveAttribute('href', `${APP}/organization/login`);
  const hrefs = screen.getAllByRole('link', { name: /^(Start Free Trial|Get Started)$/ }).map((link) => link.getAttribute('href'));
  expect(hrefs).toEqual(['free', 'standard', 'professional', 'premium'].map((plan) => `${APP}/organization/signup?plan=${plan}&billing=yearly`));
});

it('notices signing out and in inside the app when this tab is opened again', async () => {
  start();
  await waitFor(() => expect(icon()).toBeVisible());
  const later = (ms: number) => vi.spyOn(Date, 'now').mockReturnValue(new Date().getTime() + ms);
  const comeBack = () => act(async () => { document.dispatchEvent(new Event('visibilitychange')); });
  signedIn = false;
  later(10_000);
  await comeBack();
  await waitFor(() => expect(icon()).toBeNull());
  signedIn = true;
  later(60_000);
  await comeBack();
  await waitFor(() => expect(icon()).toBeVisible());
  vi.restoreAllMocks();
});
