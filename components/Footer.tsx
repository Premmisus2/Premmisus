import React from 'react';
import { Button } from './Button';
import { Logo } from './Logo';

export const Footer: React.FC = () => {
  return (
    // Removed bg-background, made border more subtle
    <footer className="pt-32 pb-12 relative overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute bottom-0 left-0 w-full h-[500px] bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
          <div className="max-w-xl">
            <h2 className="text-5xl md:text-7xl font-sans font-bold text-white mb-8 tracking-tighter">
              Ready to See What's <span className="text-accent">Possible</span>?
            </h2>
            <p className="text-text-secondary font-mono text-lg mb-8 max-w-md">
              Four systems that catch the work you already get, plus the website. Built for Canadian trades businesses. Let's build yours.
            </p>
            <Button href="#qualify" withArrow className="bg-accent text-black text-lg py-6 px-10 border-none hover:bg-white hover:text-black">
              Book a Free Strategy Call
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-12 md:gap-24">
            <div>
              <h4 className="font-mono text-sm text-white font-bold uppercase mb-6">Socials</h4>
              <ul className="space-y-4 font-mono text-sm text-text-secondary">
                {/* Same profiles as premmisus.com. X/Twitter removed 2026-10-25: x.com/premmisus is a 404. */}
                <li><a href="https://www.instagram.com/premmisus/" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">Instagram</a></li>
                <li><a href="https://www.linkedin.com/in/elliott-cuthbert-287538291" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">LinkedIn</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-sm text-white font-bold uppercase mb-6">Company</h4>
              <ul className="space-y-4 font-mono text-sm text-text-secondary">
                <li><a href="/about" className="hover:text-accent transition-colors">About</a></li>
                <li><a href="/contact" className="hover:text-accent transition-colors">Contact</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 gap-4">
          <div className="flex items-center gap-2">
            <Logo className="scale-75 origin-left" />
          </div>
          <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 font-mono text-xs text-[#7C7C86]">
            <p>© {new Date().getFullYear()} Premmisus Inc. All rights reserved.</p>
            <p>700 Osgoode Dr, London, ON N6E 2G2, Canada</p>
            <a href="tel:+12494682807" className="whitespace-nowrap hover:text-accent transition-colors">(249) 468-2807</a>
            <a href="mailto:contact@premmisus.com" className="hover:text-accent transition-colors">contact@premmisus.com</a>
            <a href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="/terms" className="hover:text-accent transition-colors">Terms of Service</a>
            <a href="/client-agreement" className="hover:text-accent transition-colors">Client Agreement</a>
            <a href="/sms-opt-in" className="hover:text-accent transition-colors">Text Messages</a>
          </div>
        </div>
      </div>
    </footer>
  );
};