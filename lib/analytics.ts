/// <reference types="vite/client" />
// What visitors do on premmisus.ca, in Google Analytics 4 (Elliott, 2026-12-05:
// how long they stay, what they scroll, where they get stuck). Google only: never
// Clarity or Hotjar (his rule).
//
// Off until VITE_GA4_ID is set in Vercel: with no ID nothing loads and nothing is
// sent. A visitor who came from a Canada text arrives with ?t=<code> (the Sales
// Portal's /api/t redirect); the code is kept for the visit and sent with every
// event as text_code, so a visit can be tied to the business that was texted.
//
// Events: page_view (each route), scroll_depth (25/50/75/100 per page),
// call_tap (any tel: link), form_start, form_field (the last field touched),
// form_submit, chat_open, chat_message. Engaged time GA4 measures by itself.

declare global {
  interface Window { dataLayer: unknown[]; gtag?: (...args: unknown[]) => void }
}

export const GA4_ID: string = (import.meta.env.VITE_GA4_ID || '').trim();
const CODE_KEY = 'pm_text_code';
const CODE_SHAPE = /^[abcdefghjkmnpqrstuvwxyz23456789]{5}$/;

let started = false;
let textCode: string | null = null;

function readTextCode(): string | null {
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('t');
    const clean = fromUrl ? fromUrl.trim().toLowerCase() : '';
    if (CODE_SHAPE.test(clean)) {
      sessionStorage.setItem(CODE_KEY, clean);
      return clean;
    }
    const kept = sessionStorage.getItem(CODE_KEY);
    return kept && CODE_SHAPE.test(kept) ? kept : null;
  } catch {
    return null;
  }
}

/** Sends one event. Does nothing while GA4 is off. */
export function track(event: string, params: Record<string, unknown> = {}) {
  if (!started || !window.gtag) return;
  window.gtag('event', event, { ...params, ...(textCode ? { text_code: textCode } : {}) });
}

/** The name a visitor would recognise a form field by, never what they typed. */
function fieldName(el: Element): string {
  const e = el as HTMLInputElement;
  return (e.name || e.id || e.getAttribute('aria-label') || e.placeholder || e.type || 'field').slice(0, 60);
}

let scrollMarks = new Set<number>();
function watchScroll() {
  const marks = [25, 50, 75, 100];
  const onScroll = () => {
    const doc = document.documentElement;
    const room = doc.scrollHeight - window.innerHeight;
    const pct = room <= 0 ? 100 : Math.round((window.scrollY / room) * 100);
    for (const m of marks) {
      if (pct >= m && !scrollMarks.has(m)) {
        scrollMarks.add(m);
        track('scroll_depth', { percent: m, page_path: window.location.pathname });
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

function watchClicksAndForms() {
  document.addEventListener('click', (ev) => {
    const link = (ev.target as Element | null)?.closest?.('a[href^="tel:"]');
    if (link) track('call_tap', { page_path: window.location.pathname });
  }, true);

  const startedForms = new WeakSet<HTMLFormElement>();
  document.addEventListener('focusin', (ev) => {
    const el = ev.target as Element | null;
    const form = el?.closest?.('form') as HTMLFormElement | null;
    if (!form || !el || !el.matches('input, textarea, select')) return;
    const formName = form.getAttribute('name') || form.id || window.location.pathname;
    if (!startedForms.has(form)) {
      startedForms.add(form);
      track('form_start', { form: formName });
    }
    track('form_field', { form: formName, field: fieldName(el) });
  }, true);

  document.addEventListener('submit', (ev) => {
    const form = ev.target as HTMLFormElement;
    track('form_submit', { form: form.getAttribute('name') || form.id || window.location.pathname });
  }, true);
}

/** Loads GA4 once. Safe to call when the ID is not set: it does nothing. */
export function startAnalytics() {
  if (started || !GA4_ID || typeof window === 'undefined') return;
  started = true;
  textCode = readTextCode();
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  // Page views are sent per route by trackPage, so the first one is not doubled.
  window.gtag('config', GA4_ID, { send_page_view: false, ...(textCode ? { text_code: textCode } : {}) });
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA4_ID)}`;
  document.head.appendChild(s);
  watchScroll();
  watchClicksAndForms();
}

/** One page view per route, and the scroll marks start again on the new page. */
export function trackPage(path: string) {
  scrollMarks = new Set<number>();
  track('page_view', { page_path: path, page_location: window.location.href, page_title: document.title });
}
