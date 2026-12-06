// Runs after `vite build`. Unknown addresses get a real HTTP 404: Vercel serves dist/404.html
// with status 404 when no file and no rewrite matches. So every page route in App.tsx must have a
// rewrite to /index.html in vercel.json, or that page would 404 on the live site. This check fails
// the build if the two lists drift apart, and checks that dist/404.html exists.
import { readFileSync, existsSync } from 'node:fs';

const app = readFileSync(new URL('../App.tsx', import.meta.url), 'utf8');
const vercel = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url), 'utf8'));

const routes = [...app.matchAll(/<Route\s+path="([^"]+)"/g)].map(m => m[1]).filter(p => p !== '*' && p !== '/');
const spaRewrites = vercel.rewrites
  .filter(r => r.destination === '/index.html')
  .map(r => new RegExp('^' + r.source + '$'));

const sample = p => p.replace(/:[a-z]+/gi, 'example-slug');
const missing = routes.filter(p => !spaRewrites.some(re => re.test(sample(p)) && re.test(sample(p) + '/')));
const tooWide = ['/does-not-exist', '/services/a/b', '/privacy/extra'].filter(p => spaRewrites.some(re => re.test(p)));

let failed = false;
if (missing.length) { console.error('check-spa-routes: no vercel.json rewrite for', missing.join(', ')); failed = true; }
if (tooWide.length) { console.error('check-spa-routes: rewrites also catch unknown paths', tooWide.join(', ')); failed = true; }
if (!existsSync(new URL('../dist/404.html', import.meta.url))) { console.error('check-spa-routes: dist/404.html missing'); failed = true; }
if (failed) process.exit(1);
console.log(`check-spa-routes: ${routes.length} routes covered by vercel.json, 404.html present`);
