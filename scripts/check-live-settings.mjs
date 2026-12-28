// Before a build for the live site: people accept the Terms and Privacy Policy, so nothing may be missing in them. And without the addresses the site would look for the API on the visitor's own computer.
import { readFileSync } from 'node:fs';

const optional = ['phone'];
const source = readFileSync('src/config/company.ts', 'utf8');
// Also when only the switch was changed and a sample stayed.
const samples = [...source.matchAll(/^  (\w+): '[^'\r\n]*\bsample\b/gim)].map(([, name]) => name);
if (samples.length || !/^export const isSample = false;/m.test(source)) {
  console.error(`The company details in src/config/company.ts are samples. Enter the real ones${samples.length ? ` (${samples.join(', ')})` : ''}, check every line, and set isSample to false.`);
  process.exit(1);
}
const gaps = [...source.matchAll(/^  (\w+): '',\r?$/gm)].map(([, name]) => name).filter((name) => !optional.includes(name));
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
