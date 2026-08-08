import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    text: 'Professional installation, excellent support and highly reliable solutions. Innosys has completely transformed our IT infrastructure.',
    author: 'Rajesh Sharma',
    position: 'Operations Director, Alpha Corp'
  },
  {
    text: 'Outstanding networking services and security implementation. The team is highly skilled and delivered the project before the deadline.',
    author: 'Meera Patel',
    position: 'Principal, Pinnacle Edu'
  },
  {
    text: 'Great technical team and timely project execution. Their CCTV surveillance setup is top-notch and provides great peace of mind.',
    author: 'Amit Desai',
    position: 'Facility Manager, Zenith Healthcare'
  },
  {
    text: 'Highly recommended for enterprise IT infrastructure. They handled our structured cabling and server room setup flawlessly.',
    author: 'Sunita Verma',
    position: 'IT Head, Stellar Logistics'
  }
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">
              What Our <span className="text-accent-600">Clients Say</span>
            </h2>
            <p className="text-slate-600 text-lg mb-8">
              We take pride in building long-lasting relationships with our clients through exceptional service, quality solutions, and unwavering support.
            </p>
            
            <div className="flex gap-4">
              <button onClick={prev} className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center hover:bg-primary-900 hover:text-white hover:border-primary-900 transition-colors">
                <ChevronLeft size={24} />
              </button>
              <button onClick={next} className="w-12 h-12 rounded-full bg-primary-900 text-white flex items-center justify-center hover:bg-accent-600 transition-colors shadow-md">
                <ChevronRight size={24} />
              </button>
            </div>
          </motion.div>

          <div className="relative min-h-[300px]">
            <Quote className="absolute -top-6 -left-6 text-slate-100 w-32 h-32 -z-10" />
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white p-8 md:p-10 rounded-2xl shadow-xl border border-slate-100"
              >
                <div className="flex gap-1 mb-6 text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-xl md:text-2xl text-slate-700 font-medium leading-relaxed mb-8 italic">
                  "{testimonials[current].text}"
                </p>
                <div>
                  <h4 className="font-bold text-primary-900 text-lg">{testimonials[current].author}</h4>
                  <p className="text-slate-500">{testimonials[current].position}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
