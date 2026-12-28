<div align="center">

# Retovix Public Site

**SaaS Marketing Site and 4-Tier Pricing for Retovix POS (React 19, TypeScript, Vite 8, Tailwind CSS v4).**

<p>
  <img src="https://img.shields.io/badge/React-19.3-DC2626?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-6.0-09090B?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-DC2626?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS v4" />
  <img src="https://img.shields.io/badge/Vite-8.4-09090B?style=for-the-badge&logo=vite&logoColor=white" alt="Vite 8" />
</p>

</div>

---

## Pages

- **Landing & Pricing (`/`, `/pricing`)**: Monthly/Yearly toggle in INR (`₹`) across `FREE`, `STANDARD`, `PROFESSIONAL` (*Most Popular*), and `PREMIUM` tiers.
- **Sign-up, sign-in and everything after** are in `retovix-web`. The links are in `src/config/app-links.ts`; old `/organization/...` addresses redirect there.
- **Profile icon**: shown in the header while the person is signed in. It asks the API (`retovix-api`, port 3000).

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
| `npm run build:live` | The same for the live site. Stops when an address is missing, or while the company details are samples or have gaps. Used by Cloudflare Pages |

---

## Retovix Ecosystem

| Project | Role | Repository |
| :--- | :--- | :--- |
| **Retovix Public Site** | SaaS landing and pricing | [Niralyx/retovix-public-site](https://github.com/Niralyx/retovix-public-site) |
| **Retovix Web** | Multi-tenant shop, POS, inventory, purchasing & branch application | [Niralyx/retovix-web](https://github.com/Niralyx/retovix-web) |
| **Retovix Admin** | Platform Owner Console for tenant lifecycle, reports & operations | [Niralyx/retovix-admin](https://github.com/Niralyx/retovix-admin) |
| **Retovix API & Worker** | NestJS + Mongoose multi-tenant backend & MongoDB job worker | [Niralyx/retovix-api](https://github.com/Niralyx/retovix-api) |
