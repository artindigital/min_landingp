import React from 'react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0C2F69] text-white pt-20 pb-10 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-1 gap-10 mb-20 border-b border-white/10 pb-16">
          {/* Brand Column */}
          <div className="space-y-6 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="mb-4">
              <img
                src="/minerva-8bill-logo.png"
                alt="Minerva x 8billionideas Logo"
                className="h-14 w-auto object-contain"
              />
              <span className="hidden text-2xl font-bold">8billionideas</span>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              8billionideas' mission is to give every student on the planet the skills and belief to change the world
            </p>
            <div className="space-y-3 text-sm text-slate-300">
              <a href="mailto:hello@8billionideas.com" className="block hover:text-white transition-colors">hello@8billionideas.com</a>
              <a href="tel:02077540398" className="block hover:text-white transition-colors">020 7754 0398</a>
              <a href="https://8billionideas.notion.site/Privacy-Policy-0d819775ea1d4a0a8bdf36d8bdaedd05" className="block hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;