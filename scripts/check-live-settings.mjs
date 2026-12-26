// Before a build for the live site: people accept the Terms and Privacy Policy, so nothing may be missing in them. And without the addresses the site would look for the API on the visitor's own computer.
import { readFileSync } from 'node:fs';

const optional = ['phone'];
const gaps = [...readFileSync('src/config/company.ts', 'utf8').matchAll(/^  (\w+): '',$/gm)].map(([, name]) => name).filter((name) => !optional.includes(name));
if (gaps.length) {
  console.error(`Terms, Privacy and Contact are not complete. Fill these in src/config/company.ts: ${gaps.join(', ')}`);
  process.exit(1);
}

const names = [...readFileSync('.env.example', 'utf8').matchAll(/^(VITE_\w+_URL)=/gm)].map(([, name]) => name);
const wrong = names.filter((name) => !process.env[name]?.startsWith('https://'));
if (wrong.length) {
  console.error(`Set these to an https address: ${wrong.join(', ')}`);
  process.exit(1);
}
