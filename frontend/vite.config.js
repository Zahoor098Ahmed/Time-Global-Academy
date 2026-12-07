import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const proxy = { '/api': process.env.ACADEMY_API_TARGET || 'http://127.0.0.1:4001' };

function previewCleanUrls() {
  return {
    name: 'academy-preview-clean-urls',
    configurePreviewServer(server) {
      const dist = resolve(server.config.root, server.config.build.outDir);
      server.middlewares.use((req, _res, next) => {
        const [path, query] = (req.url || '').split(/\?(.*)/s);
        const cleanPath = path.replace(/\/$/, '');
        if (/^(\/[a-z0-9-]+)+$/.test(cleanPath) && existsSync(resolve(dist, '.' + cleanPath, 'index.html'))) {
          req.url = cleanPath + '/index.html' + (query ? '?' + query : '');
        } else if (/^\/(courses|blog)\/[a-z0-9-]+\/?$/.test(path)) {
          req.url = '/catalog-shell.html' + (query ? '?' + query : '');
        }
        next();
      });
    },
  };
}

export default defineConfig(({ isPreview, isSsrBuild }) => ({
  appType: isPreview ? 'mpa' : 'spa',
  plugins: [react(), previewCleanUrls()],
  ...(isSsrBuild ? {} : {
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('/node_modules/')) return 'vendor';
          },
        },
      },
    },
  }),
  server: { proxy },
  preview: { proxy },
}));
