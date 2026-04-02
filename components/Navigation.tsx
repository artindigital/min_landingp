import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navigation: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/10 ${isScrolled
        ? 'bg-[#0C2F69] backdrop-blur-md shadow-sm py-3'
        : 'bg-[#0C2F69] backdrop-blur-sm py-5'
        }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="public/mvax8billlogos.png" alt="Minerva x 8billionideas" className="h-10 object-contain" />
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="https://www.8billionideas.com" className="text-white hover:text-slate-200 transition-colors text-sm font-medium">
            Find out more about 8billionideas
          </a>
          <a
            href="https://8billionideas.typeform.com/to/l8AmmTBr"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-2.5 bg-white text-[#0C2F69] text-sm font-bold rounded-full hover:bg-slate-100 hover:shadow-lg hover:-translate-y-0.5 transition-all active:scale-95"
          >
            Get Started Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-[#0C2F69] backdrop-blur-md border-b border-white/10 p-6 flex flex-col gap-4 shadow-xl">
          <a href="https://www.8billionideas.com" className="block text-center text-white hover:text-slate-200 transition-colors text-sm font-medium">
            Find out more about 8billionideas
          </a>
          <a
            href="https://8billionideas.typeform.com/to/l8AmmTBr"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsMobileMenuOpen(false)}
            className="block text-center px-5 py-3 bg-white text-[#0C2F69] font-bold rounded-xl hover:bg-slate-100"
          >
            Get Started Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navigation;