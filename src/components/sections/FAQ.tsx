import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    q: 'What services do you provide?',
    a: 'We provide comprehensive IT Infrastructure solutions, CCTV Surveillance, Networking & Structured Cabling, Access Control & Biometrics, and Annual Maintenance Contracts (AMC).'
  },
  {
    q: 'Do you offer AMC support?',
    a: 'Yes, we offer comprehensive Annual Maintenance Contracts (AMC) with preventive maintenance, remote monitoring, and rapid response technical assistance to ensure zero downtime.'
  },
  {
    q: 'Can you customize security solutions?',
    a: 'Absolutely. We assess your specific premises, risks, and operational needs to design a tailored security and access control system that fits your requirements perfectly.'
  },
  {
    q: 'Do you work with government organizations?',
    a: 'Yes, we have extensive experience executing large-scale technology and infrastructure projects for various government and public sector organizations.'
  },
  {
    q: 'How can we request a quotation?',
    a: 'You can request a quotation by filling out the contact form on our website, calling our support line, or emailing us your requirements. Our sales team will get back to you within 24 hours.'
  }
];

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className="py-24 bg-light-bg">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-900 mb-4"
          >
            Frequently Asked <span className="text-accent-600">Questions</span>
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm"
            >
              <button
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
              >
                <span className={`font-semibold text-lg transition-colors ${openIdx === idx ? 'text-accent-600' : 'text-primary-900'}`}>
                  {faq.q}
                </span>
                <ChevronDown 
                  size={20} 
                  className={`text-slate-400 transition-transform duration-300 ${openIdx === idx ? 'rotate-180' : ''}`} 
                />
              </button>
              
              <AnimatePresence>
                {openIdx === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="p-6 pt-0 text-slate-600 border-t border-slate-100">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
