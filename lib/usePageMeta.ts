import { useEffect } from 'react';

const SITE = 'https://www.premmisus.ca';

export const DEFAULT_DESCRIPTION =
  'Missed calls texted back, every lead on your phone, a review ask after every job and past customers brought back. Website included. Built for Canadian trades.';

type PageMeta = {
  /** Full page title, as it should show in the browser tab and in Google. */
  title: string;
  /** Path of the page's own address, e.g. "/privacy". Used for the canonical tag. */
  path: string;
  description?: string;
  /** Pages that should stay out of search results (the 404 page, /text). */
  noindex?: boolean;
};

function setMeta(selector: string, attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Gives each route its own title, description and canonical address.
 * The site is a single-page app with one index.html, so without this every page
 * carried the home page's title and a canonical pointing at the home page.
 * index.html deliberately has no canonical tag: Google reads the one set here
 * after rendering, and a home-page canonical in the raw HTML would contradict it.
 */
export function usePageMeta({ title, path, description = DEFAULT_DESCRIPTION, noindex = false }: PageMeta) {
  useEffect(() => {
    const url = SITE + (path === '/' ? '/' : path);
    document.title = title;

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (noindex) {
      canonical?.remove();
    } else {
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', url);
    }

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setMeta('meta[property="og:url"]', 'property', 'og:url', url);
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  }, [title, path, description, noindex]);
}
