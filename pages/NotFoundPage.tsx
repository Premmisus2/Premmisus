import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/Button';
import { usePageMeta } from '../lib/usePageMeta';

export const NotFoundPage: React.FC = () => {
  usePageMeta({ title: 'Page Not Found | Premmisus', path: '/404', noindex: true });

  return (
    <main className="bg-background text-text-primary relative min-h-screen">
      <Navbar />

      <section id="main-content" tabIndex={-1} className="px-6 pb-32 outline-none" style={{ paddingTop: '160px' }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-xs font-mono text-accent uppercase tracking-widest mb-4">Error 404</h2>
          <h1 className="text-4xl md:text-6xl font-sans font-bold text-white tracking-tighter mb-6">
            Page not found
          </h1>
          <p className="font-mono text-sm text-gray-300 leading-relaxed mb-10 max-w-xl">
            This page doesn't exist. The link may be old, or the address may have a typo.
          </p>
          <Button href="/" withArrow className="inline-flex">Back to the home page</Button>
        </div>
      </section>

      <Footer />
    </main>
  );
};
