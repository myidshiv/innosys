/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Services from './components/sections/Services';
import About from './components/sections/About';
import WhyChooseUs from './components/sections/WhyChooseUs';
import Projects from './components/sections/Projects';
import Clients from './components/sections/Clients';
import Stats from './components/sections/Stats';
import Testimonials from './components/sections/Testimonials';
import FAQ from './components/sections/FAQ';
import Contact from './components/sections/Contact';
import { ArrowUp, PhoneCall, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    // Simulate loading screen
    const timer = setTimeout(() => setLoading(false), 1200);
    
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-[100] bg-primary-900 flex items-center justify-center flex-col"
          >
            <div className="w-16 h-16 border-4 border-slate-700 border-t-accent-500 rounded-full animate-spin mb-4"></div>
            <div className="flex flex-col items-center gap-4">
              <img src="/images/logo.jpg" alt="Innosys Infotech Logo" className="w-24 h-24 rounded-xl object-contain bg-white shadow-xl" />
              <div className="flex flex-col items-center text-center">
                <h1 className="font-black text-3xl leading-none tracking-tight text-white">INNOSYS</h1>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-bold text-xl leading-none bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent tracking-wide">INFOTECH</span>
                  <span className="text-xs font-semibold leading-none text-slate-200">Pvt. Ltd.</span>
                </div>
                <div className="mt-1 border-t border-white/30 pt-1 w-full text-center flex justify-center">
                  <p className="text-[8px] tracking-[0.2em] font-medium text-slate-300 uppercase">A New Touch. A New Thought.</p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="min-h-screen flex flex-col bg-light-bg text-slate-800">
        <Navbar />
        
        <main className="flex-grow">
          <Hero />
          <Services />
          <About />
          <WhyChooseUs />
          <Projects />
          <Clients />
          <Stats />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        
        <Footer />

        {/* Floating Actions */}
        <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 20 }}
                onClick={scrollToTop}
                className="w-12 h-12 bg-white rounded-full shadow-xl flex items-center justify-center text-primary-900 border border-slate-200 hover:bg-slate-100 hover:scale-110 transition-all focus:outline-none"
                aria-label="Back to top"
              >
                <ArrowUp size={24} />
              </motion.button>
            )}
          </AnimatePresence>
          

          <a href="https://wa.me/917827247617?text=Hello%20Innosys%20Infotech,%0A%0AI%20am%20interested%20in%20your%20IT%20%26%20Security%20Solutions.%0A%0APlease%20contact%20me%20regarding:%0A%E2%80%A2%20CCTV%20Surveillance%0A%E2%80%A2%20Access%20Control%0A%E2%80%A2%20Networking%0A%E2%80%A2%20IT%20Infrastructure%0A%E2%80%A2%20Automation%20Solutions.%0A%0AThank%20you." target="_blank" rel="noreferrer" className="w-14 h-14 bg-green-500 rounded-full shadow-lg flex items-center justify-center text-white hover:bg-green-600 hover:scale-110 transition-all focus:outline-none" aria-label="WhatsApp Us">
            <MessageCircle size={28} />
          </a>
          
          <a href="tel:+917827247617" className="w-14 h-14 bg-accent-500 rounded-full shadow-[0_0_15px_rgba(0,210,255,0.4)] flex items-center justify-center text-primary-900 hover:bg-white hover:scale-110 transition-all focus:outline-none" aria-label="Call Us">
            <PhoneCall size={26} />
          </a>
        </div>
      </div>
    </>
  );
}
