import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Shield, Zap, Globe, Cpu } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary-900">
      {/* Background Gradients & Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-[30%] -right-[10%] w-[70%] h-[70%] rounded-full bg-accent-500/20 blur-[120px]" />
        <div className="absolute -bottom-[20%] -left-[10%] w-[50%] h-[50%] rounded-full bg-blue-600/20 blur-[100px]" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid lg:grid-cols-2 gap-12 items-center w-full">
        <div className="text-left pt-12 lg:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-accent-500/10 text-accent-500 font-semibold text-sm mb-6 border border-accent-500/20 shadow-[0_0_10px_rgba(0,210,255,0.2)]">
              Welcome to Innosys Infotech
            </span>
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6"
          >
            Innovative IT & Security Solutions for a <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent-500 to-blue-400">Smarter</span> and Safer Tomorrow
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-slate-300 mb-8 max-w-2xl"
          >
            Empowering Businesses with Smart Security, Reliable Networking, Modern IT Infrastructure and Automation Solutions.
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a href="#services" className="inline-flex justify-center items-center gap-2 bg-accent-500 text-primary-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:scale-105 transition-all duration-300 shadow-[0_0_20px_rgba(0,210,255,0.5)]">
              Explore Services
              <ArrowRight size={20} />
            </a>
            <a href="#contact" className="inline-flex justify-center items-center gap-2 bg-transparent text-white border-2 border-slate-700 px-8 py-4 rounded-full font-bold text-lg hover:border-accent-500 hover:bg-accent-500/10 transition-all duration-300">
              Contact Us
            </a>
          </motion.div>
        </div>

        {/* Hero Visuals / Floating Elements */}
        <div className="relative h-[400px] lg:h-[600px] hidden md:block">
          <motion.div 
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[10%] right-[10%] glass-panel-dark p-6 rounded-2xl shadow-2xl w-64 border-t-accent-500 border-t-2 z-20"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 rounded-full bg-accent-500/20 flex items-center justify-center text-accent-500">
                <Shield size={24} />
              </div>
              <div>
                <h4 className="text-white font-bold">Smart Security</h4>
                <p className="text-slate-400 text-xs">24/7 Monitoring Active</p>
              </div>
            </div>
            <div className="w-full bg-slate-800 rounded-full h-2 mt-2">
              <div className="bg-gradient-to-r from-accent-500 to-blue-500 h-2 rounded-full w-[85%]"></div>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 20, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-[20%] left-[5%] glass-panel-dark p-5 rounded-2xl shadow-2xl z-30"
          >
            <div className="flex items-center gap-4">
               <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <Globe size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">Enterprise Networking</h4>
                <p className="text-green-400 text-xs flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span> 99.9% Uptime</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            animate={{ scale: [1, 1.05, 1], rotate: [0, 2, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[20%] left-[10%] w-[70%] h-[70%] z-10"
          >
            <img 
              src="/images/header.jpg" 
              alt="Cybersecurity and IT Infrastructure" 
              className="w-full h-full object-cover rounded-3xl shadow-2xl border border-slate-700"
            />
          </motion.div>

          {/* Decorative icons floating */}
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 20, repeat: Infinity, ease: "linear" }} className="absolute right-[5%] bottom-[15%] text-slate-700 z-0">
            <Cpu size={120} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
