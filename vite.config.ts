import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import content from './docs/content.json';

interface RouteMeta {
  path: string;
  title: string;
  description: string;
}

const siteUrl = content.seo.siteUrl.replace(/\/$/, '');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** Titres et descriptions par page, tirés uniquement de docs/content.json. */
function routes(): RouteMeta[] {
  const pages: Record<string, string> = content.seo.pages;
  const list: RouteMeta[] = [
    { path: '/', title: pages['/'] ?? content.seo.siteTitle, description: content.seo.description },
    {
      path: '/projets',
      title: pages['/projets'] ?? content.seo.siteTitle,
      description: content.projectsPage.intro,
    },
    {
      path: '/a-propos',
      title: pages['/a-propos'] ?? content.seo.siteTitle,
      description: content.about.paragraphs.join(' '),
    },
    { path: '/contact', title: pages['/contact'] ?? content.seo.siteTitle, description: content.contact.intro },
  ];
  for (const project of content.projects) {
    if (!project.hasDetail) continue;
    const path = `/projets/${project.slug}`;
    list.push({
      path,
      title: pages[path] ?? project.title + content.seo.titleSuffix,
      description: project.detail?.intro ?? project.summary,
    });
  }
  return list;
}

function applyMeta(html: string, meta: RouteMeta): string {
  const url = siteUrl + meta.path;
  const title = escapeHtml(meta.title);
  const description = escapeHtml(meta.description);
  return html
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${description}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
}

function seoPlugin(): Plugin {
  let outDir = 'dist';
  return {
    name: 'portfolio-seo',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      return html
        .replaceAll('%SITE_TITLE%', escapeHtml(content.seo.siteTitle))
        .replaceAll('%SITE_NAME%', escapeHtml(content.identity.name))
        .replaceAll('%SITE_DESCRIPTION%', escapeHtml(content.seo.description))
        .replaceAll('%OG_IMAGE_ALT%', escapeHtml(content.home.portraitAlt))
        .replaceAll('%SITE_URL%', siteUrl);
    },
    closeBundle() {
      const indexPath = resolve(outDir, 'index.html');
      const base = readFileSync(indexPath, 'utf8');
      const all = routes();

      for (const meta of all) {
        const file = meta.path === '/' ? indexPath : resolve(outDir, `.${meta.path}`, 'index.html');
        mkdirSync(dirname(file), { recursive: true });
        writeFileSync(file, applyMeta(base, meta));
      }

      // Repli des hébergeurs statiques pour les adresses inconnues.
      const notFound = applyMeta(base, {
        path: '/404',
        title: content.ui.notFound.seoTitle,
        description: content.ui.notFound.text,
      }).replace('<meta name="theme-color"', '<meta name="robots" content="noindex" />\n    <meta name="theme-color"');
      writeFileSync(resolve(outDir, '404.html'), notFound);

      const urls = all
        .map((meta) => `  <url><loc>${siteUrl}${meta.path}</loc></url>`)
        .join('\n');
      writeFileSync(
        resolve(outDir, 'sitemap.xml'),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      );
      writeFileSync(
        resolve(outDir, 'robots.txt'),
        `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), seoPlugin()],
  build: {
    target: 'es2022',
  },
});
