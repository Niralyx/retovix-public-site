<div align="center">

# Retovix Public Site

**SaaS Marketing Site, 4-Tier Pricing, Trial Sign-Up, Email OTP Verification, Business Profile Setup & Tenant Organization Launcher for Retovix POS (React 19, TypeScript, Vite 8, Tailwind CSS v4).**

<p>
  <img src="https://img.shields.io/badge/React-19.3-DC2626?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-09090B?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-DC2626?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8.4-09090B?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
</p>

</div>

---

## SaaS Onboarding Flow

1. **Landing & Pricing (`/`, `/pricing`)**: Monthly/Yearly toggle in INR (`₹`) across `FREE`, `STANDARD`, `PROFESSIONAL` (*Most Popular*), and `PREMIUM` tiers.
2. **Trial Sign-Up (`/organization/signup`)**: Dark-split registration form collecting name, email, password, industry, mobile number, state, and terms acceptance.
3. **Email Verification (`/organization/verify-email`)**: 6-digit OTP verification with resend cooldown.
4. **Business Profile Setup (`/organization/setup`)**: Retail/Restaurant vertical selector, business details, country/state, GSTIN, address, currency, timezone, inventory start date, and tenant provisioning stages.
5. **Tenant Organizations (`/organizations`)**: Displays provisioned tenant ID, trial status, and clickable **Dashboard URL** (`Go to Organization` linking into `retovix-web`).
6. **Sign in (`/organization/login`)**, forgot and reset password. While the session is valid, the header shows a profile icon instead of the sign-in links.
7. **Plan and billing (`/organization/billing/:organizationId`)**: Current plan, trial end, and plan changes. No online payment yet.

These pages need the API (`retovix-api`, port 3000) running.

---

## Quick Start

> **Prerequisites:** Node.js `20.19+` and npm `10+`.

```bash
git clone https://github.com/Niralyx/retovix-public-site.git
cd retovix-public-site
npm install
cp .env.example .env
npm run dev
```

Default local dev port is `3600` (`http://localhost:3600`), linking to `retovix-web` at `VITE_APP_URL` (`http://localhost:5173`).

| Script | Purpose |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port `3600` |
| `npm run verify` | Run types, lint, tests, build, and code scan |
| `npm run typecheck` | Run TypeScript type checker (`tsc --noEmit`) |
| `npm run lint` | Run ESLint with React Hooks & JSX a11y rules |
| `npm test` | Run Vitest + Testing Library test suite |
| `npm run build` | Build production bundle (`tsc --noEmit && vite build`) |

---

## Retovix Ecosystem

| Project | Role | Repository |
| :--- | :--- | :--- |
| **Retovix Public Site** | SaaS landing, pricing, trial signup, business setup & tenant launcher | [Niralyx/retovix-public-site](https://github.com/Niralyx/retovix-public-site) |
| **Retovix Web** | Multi-tenant shop, POS, inventory, purchasing & branch application | [Niralyx/retovix-web](https://github.com/Niralyx/retovix-web) |
| **Retovix Admin** | Platform Owner Console for tenant lifecycle, reports & operations | [Niralyx/retovix-admin](https://github.com/Niralyx/retovix-admin) |
| **Retovix API & Worker** | NestJS + Mongoose multi-tenant backend & MongoDB job worker | [Niralyx/retovix-api](https://github.com/Niralyx/retovix-api) |
| **Retovix Project Flow** | Interactive architecture blueprint, flow diagrams, UI inventory & user guide | [Niralyx/retovix-project-flow](https://github.com/Niralyx/retovix-project-flow) |
