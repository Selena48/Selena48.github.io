import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const browserDir = join(process.cwd(), 'dist', 'selenaWebsite', 'browser');
const indexFile = join(browserDir, 'index.html');
const fallbackFile = join(browserDir, '404.html');

if (existsSync(indexFile)) {
  copyFileSync(indexFile, fallbackFile);
  console.log('Created GitHub Pages SPA fallback: 404.html');
}

