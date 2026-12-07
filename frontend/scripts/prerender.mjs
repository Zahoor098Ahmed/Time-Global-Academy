import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build, loadEnv } from 'vite';

const root = process.cwd();
const productionOrigin = 'https://timeglobalacademy.com';
const configuredUrl = process.env.SITE_URL ?? loadEnv('production', root, 'SITE_URL').SITE_URL ?? productionOrigin;
const origin = configuredUrl ? validateOrigin(configuredUrl) : null;
const dist = resolve('dist');

function validateOrigin(value) {
  const url = new URL(value);
  if (!['http:', 'https:'].includes(url.protocol) || url.pathname !== '/' || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be the public site origin, for example https://timeglobalacademy.com');
  }
  return url.origin;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
}

async function writePage(path, markup) {
  const file = join(dist, path);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, markup);
}

const template = await readFile(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!-- seo -->') || !template.includes('<div id="root"></div>')) {
  throw new Error('The frontend HTML template is missing its SEO or app placeholder.');
}

const ssrDirectory = await mkdtemp(resolve('node_modules', '.academy-ssr-'));
try {
  await build({
    build: { ssr: 'src/prerender.jsx', outDir: ssrDirectory, copyPublicDir: false, emptyOutDir: true },
    logLevel: 'warn',
  });
  const { baseline, listPublicPaths, authPaths, getSeo, seoTags, renderPage, renderNotFound } =
    await import(pathToFileURL(join(ssrDirectory, 'prerender.js')).href);

  const cmsUrl = process.env.CMS_API_URL ?? loadEnv('production', root, 'CMS_API_URL').CMS_API_URL;
  let content = baseline;
  if (cmsUrl) {
    const response = await fetch(cmsUrl.replace(/\/$/, '') + '/content', { signal: AbortSignal.timeout(15000) });
    if (!response.ok) throw new Error('Unable to load published CMS content (HTTP ' + response.status + ').');
    const snapshot = await response.json();
    if (!Object.keys(baseline).filter(key => !['categories', 'ages'].includes(key)).every(key => Array.isArray(snapshot[key]))) {
      throw new Error('The CMS response is missing published content.');
    }
    const validSlug = item => typeof item?.id === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id);
    if (![...snapshot.courses, ...snapshot.articles].every(validSlug)) throw new Error('The CMS response has invalid public URLs.');
    content = { ...baseline, ...snapshot };
  }
  const publicPaths = listPublicPaths(content);

  function html(path, markup = '') {
    const seo = getSeo(path, origin, content);
    const head = seoTags(seo).map(([type, attributes, content]) => {
      const attrs = Object.entries(attributes).map(([name, value]) => `${name}="${escapeHtml(value)}"`).join(' ');
      return content ? `<${type} data-seo ${attrs}>${content}</${type}>` : `<${type} data-seo ${attrs}>`;
    }).join('\n    ');
    return template
      .replace('<html lang="en">', () => origin ? `<html lang="en" data-site-origin="${escapeHtml(origin)}">` : '<html lang="en">')
      .replace('<title>Time Global Academy</title>', () => `<title>${escapeHtml(seo.title)}</title>`)
      .replace('<!-- seo -->', () => head)
      .replace('<div id="root"></div>', () => `<div id="root">${markup}</div>`);
  }

  for (const path of publicPaths) await writePage(path.slice(1) + (path === '/' ? 'index.html' : '/index.html'), html(path, await renderPage(path, content)));
  for (const path of [...authPaths, '/admin']) await writePage(path.slice(1) + '/index.html', html(path));
  await writePage('catalog-shell.html', html('/catalog-shell'));
  await writePage('404.html', html('/404', renderNotFound()));
  await writePage('robots.txt', 'User-agent: *\nAllow: /\n' + (origin ? `Sitemap: ${origin}/sitemap.xml\n` : ''));
  if (origin) {
    const urls = publicPaths.map(path => `  <url><loc>${escapeHtml(new URL(path, origin).href)}</loc></url>`).join('\n');
    await writePage('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  }
  console.log(`Pre-rendered ${publicPaths.length} public pages. ${origin ? 'Sitemap generated for ' + origin : 'Preview build with indexing disabled.'}`);
} finally {
  await rm(ssrDirectory, { recursive: true, force: true });
}
