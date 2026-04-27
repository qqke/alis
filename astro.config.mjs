import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

const basePath = process.env.BASE_PATH || '/';
const siteUrl = process.env.SITE_URL || 'https://example.com';

function createDev404Plugin(basePath) {
  const normalizedBase = basePath.endsWith('/') ? basePath.slice(0, -1) : basePath;

  function normalizePath(pathname) {
    if (!normalizedBase || !pathname.startsWith(normalizedBase)) return pathname;
    const appPath = pathname.slice(normalizedBase.length) || '/';
    return appPath.startsWith('/') ? appPath : `/${appPath}`;
  }

  function isKnownRoute(pathname) {
    const appPath = normalizePath(pathname).replace(/\/$/, '') || '/';
    return appPath === '/' || appPath === '/about' || appPath === '/contact' || appPath === '/recruit' || appPath === '/404';
  }

  return {
    name: 'alis-dev-404',
    configureServer(server) {
      server.httpServer?.prependListener('request', (req) => {
        const rawUrl = req.url || '/';
        const url = new URL(rawUrl, 'http://127.0.0.1');
        const pathname = url.pathname;

        if (pathname.startsWith(`${normalizedBase}/404`)) return;
        if (normalizedBase && !pathname.startsWith(normalizedBase)) return;
        if (pathname.includes('.')) return;

        if (!isKnownRoute(pathname)) {
          const target = `${normalizedBase}/404/`;
          req.url = `${target}${url.search}`;
        }
      });
    },
  };
}

export default defineConfig({
  site: siteUrl,
  base: basePath,
  trailingSlash: 'always',
  vite: {
    resolve: {
      preserveSymlinks: true,
    },
    plugins: [tailwindcss(), createDev404Plugin(basePath)],
  },
});
