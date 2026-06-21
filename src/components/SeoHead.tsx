import { useEffect } from 'react';
import { SITE_URL, OG_IMAGE, type PageSeo } from '../config/seo';

function isStaging(): boolean {
  return typeof window !== 'undefined' && window.location.hostname.includes('bolt.host');
}

export default function SeoHead({ page }: { page: PageSeo }) {
  useEffect(() => {
    const canonical = `${SITE_URL}${page.path === '/' ? '' : page.path}`;
    const robotsContent = isStaging() ? 'noindex,nofollow' : 'index, follow';

    document.title = page.title;

    setMeta('description', page.description);
    setMeta('robots', robotsContent);

    setLink('canonical', canonical);

    setMeta('og:title', page.title, 'property');
    setMeta('og:description', page.description, 'property');
    setMeta('og:url', canonical, 'property');
    setMeta('og:type', 'website', 'property');
    setMeta('og:image', OG_IMAGE, 'property');

    setMeta('twitter:card', 'summary_large_image', 'name');
    setMeta('twitter:title', page.title, 'name');
    setMeta('twitter:description', page.description, 'name');
    setMeta('twitter:image', OG_IMAGE, 'name');
  }, [page]);

  return null;
}

function setMeta(key: string, content: string, attr: 'name' | 'property' = 'name') {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
}

function setLink(rel: string, href: string) {
  let el = document.querySelector(`link[rel="${rel}"]`) as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
}
