import { defineConfig } from 'vitest/config';
import { readFileSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { isAbsolute, relative, resolve } from 'node:path';
import react from '@vitejs/plugin-react';

function orbitFonts() {
  const serveFonts = (root: string) => (req: any, res: any, next: () => void) => {
    const rawPath = (req.url || '').split('?', 1)[0];
    const prefix = rawPath.startsWith('/dist/fonts/')
      ? '/dist/fonts/'
      : rawPath.startsWith('/fonts/')
        ? '/fonts/'
        : null;
    if (!prefix) return next();

    let fileName: string;
    try {
      fileName = decodeURIComponent(rawPath.slice(prefix.length));
    } catch {
      res.statusCode = 400;
      res.end('Bad font path');
      return;
    }

    const directory = resolve(root, prefix === '/dist/fonts/' ? 'dist/fonts' : 'public/fonts');
    const filePath = resolve(directory, fileName);
    const relPath = relative(directory, filePath);
    if (!fileName || relPath.startsWith('..') || isAbsolute(relPath)) {
      res.statusCode = 400;
      res.end('Bad font path');
      return;
    }

    void readFile(filePath).then((bytes) => {
      res.statusCode = 200;
      res.setHeader('Content-Type', filePath.toLowerCase().endsWith('.txt') ? 'text/plain' : 'font/ttf');
      res.setHeader('Content-Length', bytes.byteLength);
      res.end(bytes);
    }).catch(() => {
      res.statusCode = 404;
      res.end('Font not found');
    });
  };

  return {
    name: 'orbit-fonts',
    configureServer(server: { config: { root: string }; middlewares: { use: (fn: ReturnType<typeof serveFonts>) => void } }) {
      server.middlewares.use(serveFonts(server.config.root));
    },
    configurePreviewServer(server: { config: { root: string }; middlewares: { use: (fn: ReturnType<typeof serveFonts>) => void } }) {
      server.middlewares.use(serveFonts(server.config.root));
    },
  };
}

export default defineConfig({
  base: './',
  optimizeDeps: { exclude: ['harfbuzzjs'] },
  build: { target: 'esnext' },
  plugins: [react(), orbitFonts(), {
    name: 'orbit-entry',
    transformIndexHtml: {
      order: 'pre',
      handler: () => readFileSync('source.html', 'utf8'),
    },
  }],
  appType: 'spa',
  test: {
    include: ['shared/**/*.test.ts', 'features/**/*.test.ts'],
    environment: 'jsdom',
    restoreMocks: true,
    clearMocks: true,
  },
});
