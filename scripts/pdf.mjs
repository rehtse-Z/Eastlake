// Prints the Final Presentation to PDF with headless Google Chrome.
// Usage: npm run dev (or npm run preview) in one terminal, then `npm run pdf [base-url]`.
// Writes exports/eastlake-shorewalk-16x9.pdf and exports/eastlake-shorewalk-11x17.pdf.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';

const base = process.argv[2] ?? 'http://localhost:5173/';
const chrome = [
  process.env.CHROME,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].find((p) => p && existsSync(p));
if (!chrome) throw new Error('Google Chrome not found. Set CHROME=/path/to/chrome.');

mkdirSync('exports', { recursive: true });
for (const [route, name] of [
  ['print', 'eastlake-shorewalk-16x9.pdf'],
  ['print/tabloid', 'eastlake-shorewalk-11x17.pdf'],
]) {
  const out = resolve('exports', name);
  execFileSync(chrome, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-pdf-header-footer',
    '--run-all-compositor-stages-before-draw',
    '--virtual-time-budget=15000',
    `--print-to-pdf=${out}`,
    `${base}#/${route}`,
  ], { stdio: 'inherit' });
  console.log('wrote', out);
}
