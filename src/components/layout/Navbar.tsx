import React, { useState, useEffect } from 'react';
import { Menu, X, PhoneCall } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'About Us', href: '#about' },
  { name: 'Government Projects', href: '#projects' },
  { name: 'Clients', href: '#clients' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      setScrollProgress(Number(scroll));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-panel shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => window.scrollTo(0, 0)}>
            <div className="flex items-center gap-2">
              <img src="/images/logo.jpg" alt="Innosys Infotech Logo" className="w-16 h-16 rounded-lg object-contain bg-white shadow-lg" />
              <div className="flex flex-col">
                <h1 className={`font-black text-2xl leading-none tracking-tight ${isScrolled ? 'text-primary-900' : 'text-white'}`}>INNOSYS</h1>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="font-bold text-lg leading-none bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent tracking-wide">INFOTECH</span>
                  <span className={`text-[10px] font-semibold leading-none ${isScrolled ? 'text-slate-800' : 'text-slate-200'}`}>Pvt. Ltd.</span>
                </div>
                <div className={`mt-0.5 border-t ${isScrolled ? 'border-primary-900/30' : 'border-white/30'} pt-0.5`}>
                  <p className={`text-[7px] tracking-[0.2em] font-medium ${isScrolled ? 'text-slate-600' : 'text-slate-300'} uppercase`}>A New Touch. A New Thought.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent-500 ${isScrolled ? 'text-slate-700' : 'text-slate-700 lg:text-slate-200'}`}
              >
                {link.name}
              </a>
            ))}
            <a href="#contact" className="hidden lg:flex items-center gap-2 bg-accent-500 text-primary-900 px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-white hover:text-primary-900 transition-all shadow-[0_0_15px_rgba(0,210,255,0.4)]">
              <PhoneCall size={16} />
              Get a Quote
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 rounded-md ${isScrolled ? 'text-primary-900' : 'text-white'}`}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-slate-100"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-accent-600 hover:bg-slate-50 rounded-md"
                >
                  {link.name}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="mt-4 flex items-center justify-center gap-2 bg-primary-900 text-white px-5 py-3 rounded-md font-medium">
                <PhoneCall size={18} />
                Get a Quote
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Scroll Progress Bar */}
      <div className="absolute bottom-0 left-0 h-0.5 bg-accent-500 transition-all duration-75" style={{ width: `${scrollProgress * 100}%` }} />
    </header>
  );
}
