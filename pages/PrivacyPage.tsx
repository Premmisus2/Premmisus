import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { usePageMeta } from '../lib/usePageMeta';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="mb-10">
    <h2 className="text-xs font-mono text-accent uppercase tracking-widest mb-4">{title}</h2>
    <div className="font-mono text-sm text-gray-300 leading-relaxed space-y-3">{children}</div>
  </div>
);

export const PrivacyPage: React.FC = () => {
  usePageMeta({
    title: 'Privacy Policy | Premmisus',
    path: '/privacy',
    description: 'How Premmisus Inc. collects, uses and protects personal information, and how to reach our Privacy Officer.',
  });
  return (
    <main className="bg-background text-text-primary relative min-h-screen">
      <Navbar />

      <section id="main-content" tabIndex={-1} className="outline-none px-6 pb-32" style={{ paddingTop: '160px' }}>
        <div className="max-w-3xl mx-auto">

          {/* Header */}
          <div className="mb-16">
            <h2 className="text-xs font-mono text-accent uppercase tracking-widest mb-4">Legal</h2>
            <h1 className="text-4xl md:text-6xl font-sans font-bold text-white tracking-tighter mb-6">
              Privacy Policy
            </h1>
            <p className="font-mono text-sm text-text-secondary">
              Last updated: December 5, 2026
            </p>
          </div>

          {/* Card */}
          <div className="bg-black/40 border border-white/10 rounded-2xl backdrop-blur-md p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-white/10 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-white/10 rounded-br-2xl" />

            <div className="relative z-10">

              <Section title="1. Who We Are">
                <p>
                  Premmisus Inc. ("Premmisus," "we," "us," or "our") is a Canadian marketing agency operating at{' '}
                  <a href="https://premmisus.ca" className="text-accent underline underline-offset-2">premmisus.ca</a>.
                  We are committed to protecting the personal information of individuals who interact with our website
                  in accordance with the <em>Personal Information Protection and Electronic Documents Act</em> (PIPEDA)
                  and Canada's Anti-Spam Legislation (CASL).
                </p>
                <p>
                  <strong className="text-white">Privacy Officer.</strong> Elliott Cuthbert is responsible for how
                  Premmisus handles personal information. You can reach him at{' '}
                  <a href="mailto:elliott@premmisus.com" className="text-accent underline underline-offset-2">elliott@premmisus.com</a> or by mail at
                  Premmisus Inc., Attn: Privacy Officer, 700 Osgoode Dr, London, ON N6E 2G2, Canada.
                </p>
              </Section>

              <Section title="2. Information We Collect">
                <p>When you fill in a form on this website, we collect what that form asks for:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Your name</li>
                  <li>Your email address and/or phone number</li>
                  <li>Your business name, where the form asks for it</li>
                  <li>Your answers to our three short questions: your industry, whether you have a website, and where jobs slip away</li>
                  <li>Your message, and the best time to call you, if you give one</li>
                  <li>Whether you ticked the optional text message box, with the wording you agreed to</li>
                </ul>
                <p>
                  With each form submission we also record the page you were on, your IP address and your browser
                  type, so we have a record of your request and your consent. Our hosting provider also records
                  standard technical data when you visit (IP address, browser type and the pages requested) for
                  security and performance.
                </p>
                <p>
                  <strong className="text-white">Chat assistant.</strong> This website has an AI chat assistant.
                  What you type in the chat is sent to <strong className="text-white">Anthropic</strong>, which
                  processes it to write the replies. If you leave your details in the chat, they reach our sales
                  system with a short note about what you asked, the same way a form does.
                </p>
                <p>
                  <strong className="text-white">Public business listings.</strong> We also contact businesses
                  directly about our services. For that outreach we may use business contact details published in
                  public business listings, such as Google Maps (for example a business's name, phone number and
                  address).
                </p>
              </Section>

              <Section title="3. Why We Collect It">
                <p>We use your personal information solely to:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Respond to your inquiry about our services</li>
                  <li>Determine whether our services are a fit for your business</li>
                  <li>Contact you via email or phone to schedule a discovery call</li>
                  <li>Send you relevant follow-up communications (with your consent)</li>
                  <li>Contact businesses about our services, using details from public business listings</li>
                </ul>
                <p>We do not sell, rent, or trade your personal information to third parties.</p>
              </Section>

              <Section title="4. Third-Party Services">
                <p>
                  When you submit a form, your details are stored in our own sales system so our team can
                  follow up with you. That system runs on <strong className="text-white">Supabase</strong> (database
                  hosting). Our team is alerted through <strong className="text-white">Telegram</strong>, and{' '}
                  <strong className="text-white">Cloudflare Turnstile</strong> checks that the submission comes from
                  a person rather than a bot. If you agree to text messages, they are sent through{' '}
                  <strong className="text-white">Twilio</strong>. Chat messages are processed by{' '}
                  <strong className="text-white">Anthropic</strong>. This website is hosted on{' '}
                  <strong className="text-white">Vercel</strong>, and its fonts load from{' '}
                  <strong className="text-white">Google Fonts</strong>.
                </p>
                <p>
                  These providers may store or process your information outside Canada, including in the United
                  States. While it is there, it may be accessed by the courts, law enforcement and national
                  security authorities of that country.
                </p>
                <p>
                  <strong className="text-white">Cookies and tracking.</strong> This website does not use analytics
                  or advertising trackers and does not set cookies. Two things load from other providers on every
                  page: the fonts, from Google Fonts, so Google receives your IP address when your browser fetches
                  them; and Cloudflare Turnstile, the security check described above.
                </p>
              </Section>

              <Section title="5. Your Consent (CASL)">
                <p>
                  Submitting a form on this website lets us reply to your inquiry by phone or email. It does
                  not sign you up for text messages.
                </p>
                <p>
                  If you contact us through this website, we text you (SMS) only if you tick the optional SMS
                  checkbox on our forms. The checkbox is unchecked by default and is not required to submit a form or to buy anything
                  from us. It covers informational messages only: call recaps, meeting confirmations and
                  reminders.
                </p>
                <p>
                  Email: if you send us an inquiry, we may email you about it and about our services for up to
                  six months afterwards, as Canada's anti-spam law (CASL) allows.
                </p>
                <p>
                  You may withdraw your consent and unsubscribe from communications at any time by replying
                  "STOP" to any SMS, replying "unsubscribe" to any email, or contacting us directly at{' '}
                  <a href="mailto:contact@premmisus.com" className="text-accent underline underline-offset-2">contact@premmisus.com</a>.
                </p>
                <p>
                  <strong className="text-white">SMS terms.</strong> Message frequency varies. Message and
                  data rates may apply. Reply HELP for help or STOP to opt out at any time. Carriers are
                  not liable for delayed or undelivered messages.
                </p>
                <p>
                  No mobile information will be shared or sold to third parties, affiliates or lead
                  generators for marketing or promotional purposes. Text messaging originator opt-in
                  data and consent will not be shared or sold to any third parties or lead generators.
                </p>
              </Section>

              <Section title="6. Data Retention">
                <p>
                  We keep your personal information only as long as we need it for the purposes in this policy,
                  or as long as the law requires. If you send us an enquiry and don't become a client, we keep
                  it only as long as we need it to follow up with you, and we delete it when you ask us to.
                </p>
                <p>
                  If you ask us to stop texting or emailing you, we keep a note of your number or email address
                  so that we don't contact you again.
                </p>
              </Section>

              <Section title="7. Your Rights">
                <p>Under PIPEDA, you have the right to:</p>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  <li>Access the personal information we hold about you</li>
                  <li>Request correction of inaccurate information</li>
                  <li>Request deletion of your data (subject to legal retention obligations)</li>
                  <li>Withdraw consent to marketing communications at any time</li>
                  <li>File a complaint with the Office of the Privacy Commissioner of Canada</li>
                </ul>
                <p>
                  To exercise any of these rights, contact our Privacy Officer at{' '}
                  <a href="mailto:elliott@premmisus.com" className="text-accent underline underline-offset-2">elliott@premmisus.com</a>.
                  We will respond within 30 days.
                </p>
              </Section>

              <Section title="8. Security">
                <p>
                  We implement industry-standard security measures to protect your personal information,
                  including encrypted data transmission (HTTPS) and access controls on our CRM platform.
                  No method of transmission over the internet is 100% secure, but we take all reasonable
                  precautions to protect your data.
                </p>
              </Section>

              <Section title="9. Changes to This Policy">
                <p>
                  We may update this Privacy Policy from time to time. The "last updated" date at the top of
                  this page will reflect the most recent revision. Continued use of our website after
                  any changes constitutes acceptance of the updated policy.
                </p>
              </Section>

              <Section title="10. Contact">
                <p>
                  For any questions or concerns about this Privacy Policy or our data practices, contact us at:
                </p>
                <p>
                  <strong className="text-white">Premmisus Inc.</strong><br />
                  700 Osgoode Dr, London, ON N6E 2G2, Canada<br />
                  <a href="mailto:contact@premmisus.com" className="text-accent underline underline-offset-2">contact@premmisus.com</a>
                </p>
                <p>
                  Privacy Officer: Elliott Cuthbert,{' '}
                  <a href="mailto:elliott@premmisus.com" className="text-accent underline underline-offset-2">elliott@premmisus.com</a>
                </p>
              </Section>

            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};
