import React from 'react';
import { motion } from 'motion/react';

const clients = Array.from({ length: 21 }, (_, i) => `/images/Clients/${i + 1}.jpg`);
const partners = Array.from({ length: 20 }, (_, i) => `/images/Dealers/${i + 1}.jpg`);

export default function Clients() {
  return (
    <section id="clients" className="py-20 bg-slate-50 border-y border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clients Marquee */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-primary-900">Trusted by Businesses Across Multiple Industries</h3>
          </div>
          
          <div className="relative w-full flex bg-white py-12 rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-20 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-20 pointer-events-none"></div>
            
            <div className="flex w-[300%] animate-marquee items-center hover:[animation-play-state:paused]" style={{ animationDuration: '25s' }}>
              {/* Double array for seamless looping */}
              {[...clients, ...clients].map((client, idx) => (
                <div key={idx} className="w-1/3 sm:w-1/4 md:w-1/6 flex-shrink-0 flex justify-center items-center px-4 py-6">
                  <div className="client-card relative h-24 w-44 bg-white rounded-xl shadow-md flex items-center justify-center border border-slate-200 p-4 cursor-pointer">
                    <img src={client} alt="Client" className="client-logo w-full h-full object-contain" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Authorized Dealers Marquee */}
        <div>
          <div className="text-center mb-10">
            <h3 className="text-2xl font-bold text-primary-900">We are Authorized Dealer of</h3>
          </div>
          
          <div className="relative w-full flex py-8 overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-50 to-transparent z-20 pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-50 to-transparent z-20 pointer-events-none"></div>
            
            {/* Reverse Marquee */}
            <div className="flex w-[300%] animate-marquee items-center hover:[animation-play-state:paused]" style={{ animationDirection: 'reverse', animationDuration: '25s' }}>
              {[...partners, ...partners].map((partner, idx) => (
                <div key={idx} className="w-1/3 sm:w-1/4 md:w-1/6 flex-shrink-0 flex justify-center items-center px-4 py-6">
                  <div className="client-card relative h-24 w-44 bg-white rounded-xl shadow-md flex items-center justify-center border border-slate-200 p-4 cursor-pointer">
                    <img src={partner} alt="Authorized Dealer" className="client-logo w-full h-full object-contain" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
