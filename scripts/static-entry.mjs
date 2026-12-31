import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

// Keep the project root and direct routes usable on a plain static server.
const output = await readFile('dist/index.html', 'utf8');
const assetRefs = [...output.matchAll(/(?:src|href)="\.\/assets\/([^"]+)"/g)].map((m) => m[1]);
if (assetRefs.length === 0) {
  throw new Error('dist/index.html contains no ./assets/ references.');
}
for (const asset of assetRefs) {
  await access(path.join('dist', 'assets', asset));
}
const entry = output.replaceAll('./assets/', '/dist/assets/');
await writeFile('index.html', entry);
for (const route of ['en', 'ar', 'mix', 'lab']) {
  await mkdir(route, { recursive: true });
  await writeFile(route + '/index.html', entry);
}
