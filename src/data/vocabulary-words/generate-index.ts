// @ts-nocheck
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIR = __dirname;
const OUT_FILE = path.join(DIR, 'index.ts');
const EXCLUDE = ['index.ts', 'generate-index.ts'];

const files: string[] = fs.readdirSync(DIR)
  .filter((f: string) => f.endsWith('.ts') && !EXCLUDE.includes(f));

const exportLines = files.map((f: string) => `export { default as ${f.replace(/\.ts$/, '')} } from './${f.replace(/\.ts$/, '')}';`);

fs.writeFileSync(OUT_FILE, exportLines.join('\n') + '\n');

console.log('index.ts generated with', files.length, 'exports.'); 