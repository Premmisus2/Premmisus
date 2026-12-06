import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Methodology } from './components/Methodology';
import { Services } from './components/Services';
import { Comparison } from './components/Comparison';
import { FAQ } from './components/FAQ';
import { Qualifier } from './components/Qualifier';
import { Footer } from './components/Footer';
import { Chatbot } from './components/Chatbot';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { TermsPage } from './pages/TermsPage';
import { ClientAgreementPage } from './pages/ClientAgreementPage';
import { SmsOptInPage } from './pages/SmsOptInPage';
import { ContactPage } from './pages/ContactPage';
import { AboutPage } from './pages/AboutPage';
import { TextInfoPage } from './pages/TextInfoPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { usePageMeta } from './lib/usePageMeta';

function HomePage() {
  const location = useLocation();
  usePageMeta({ title: 'Premmisus | Calls, Leads and Reviews for Canadian Trades', path: '/' });

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) {
        setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 100);
      }
    }
  }, [location]);

  return (
    <main className="bg-background text-text-primary selection:bg-accent selection:text-black relative min-h-screen grid-overlay">
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Methodology />
        <Services />
        <Comparison />
        <FAQ />
        {/* Testimonials off 2026-12-04 (Elliott): back with real client quotes only. */}
        <Qualifier />
        <Footer />
      </div>
    </main>
  );
}

function App() {
  return (
    <BrowserRouter>
      {/* First thing a keyboard user reaches; hidden until it has focus. Each page marks its
          content start with id="main-content". */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:bg-accent focus:text-black focus:font-mono focus:font-bold focus:text-sm focus:px-4 focus:py-3 focus:rounded-lg"
      >
        Skip to content
      </a>
      <Chatbot />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/services/:slug" element={<ServiceDetailPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/terms" element={<TermsPage />} />
        <Route path="/client-agreement" element={<ClientAgreementPage />} />
        <Route path="/sms-opt-in" element={<SmsOptInPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/text" element={<TextInfoPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
