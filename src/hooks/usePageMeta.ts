import { useEffect } from 'react';
import { seo } from '../data/content';

interface PageMeta {
  title: string;
  description: string;
  path: string;
}

function setMeta(selector: string, attr: 'content' | 'href', value: string): void {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/** Met à jour <title>, la meta description, l'URL canonique et les balises Open Graph. */
export function usePageMeta({ title, description, path }: PageMeta): void {
  useEffect(() => {
    const url = seo.siteUrl.replace(/\/$/, '') + path;
    document.title = title;
    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', title);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('link[rel="canonical"]', 'href', url);
  }, [title, description, path]);
}
