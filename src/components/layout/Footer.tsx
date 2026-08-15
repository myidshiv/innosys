import React from 'react';
import { Facebook, Linkedin, Instagram, ArrowRight, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary-900 pt-20 pb-10 border-t-4 border-accent-500">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <img src="/images/logo.jpg" alt="Innosys Infotech Logo" className="w-16 h-16 rounded-lg object-contain bg-white shadow-lg" />
              <div className="flex flex-col">
                <h1 className="font-black text-2xl leading-none tracking-tight text-white">INNOSYS</h1>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="font-bold text-lg leading-none bg-gradient-to-r from-blue-700 to-cyan-500 bg-clip-text text-transparent tracking-wide">INFOTECH</span>
                  <span className="text-[10px] font-semibold leading-none text-slate-200">Pvt. Ltd.</span>
                </div>
                <div className="mt-0.5 border-t border-white/30 pt-0.5">
                  <p className="text-[7px] tracking-[0.2em] font-medium text-slate-300 uppercase">A New Touch. A New Thought.</p>
                </div>
              </div>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Delivering advanced and reliable solutions in IT Infrastructure, Security, Networking, and Automation to help businesses operate securely and intelligently.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.facebook.com/innosysinfotech/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://www.instagram.com/innosysinfotech?igsh=bGl3dHNzdG90dWhp" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-white hover:bg-accent-500 hover:text-primary-900 transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-12 after:bg-accent-500">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Government Projects', 'Clients', 'Testimonials', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-slate-400 hover:text-accent-500 transition-colors text-sm flex items-center gap-2">
                    <ArrowRight size={14} />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-12 after:bg-accent-500">Services</h4>
            <ul className="space-y-3">
              {['CCTV Surveillance', 'Networking & Wi-Fi', 'IT Infrastructure', 'Access Control', 'Annual Maintenance'].map((service) => (
                <li key={service}>
                  <a href="#services" className="text-slate-400 hover:text-accent-500 transition-colors text-sm flex items-center gap-2">
                    <ArrowRight size={14} />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-12 after:bg-accent-500">Get in Touch</h4>
            <p className="text-slate-400 text-sm mb-4">C-78, Sector-2, Noida, Gautam Buddha Nagar, Uttar Pradesh, India 201301 <br /> Call Us: +91 7827247617, 9311308683, 9873692286, +0120-4314138 <br /> Email Us: innosysncr@gmail.com</p>
            {/*<form className="flex flex-col gap-3" onSubmit={(e) => e.preventDefault()}>
              <input type="email" placeholder="Your email address" className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-accent-500 text-sm" />
              <button className="w-full bg-accent-500 text-primary-900 font-bold py-3 rounded-lg hover:bg-white transition-colors text-sm">
                Subscribe Now
              </button>
            </form>*/}
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            &copy; {new Date().getFullYear()} Innosys Infotech. All rights reserved.
          </p>
          {/*<div className="flex gap-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>*/}
          <p className="text-sm text-slate-400">
            Designed &amp; Developed by{" "}
            <a href="https://www.tejexaai.com" target="_blank" rel="noopener noreferrer" className="font-semibold text-accent-400 hover:text-white transition-colors duration-300" aria-label=" www.tejexaAi.com" > TejexaAi.com </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
