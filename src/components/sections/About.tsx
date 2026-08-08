import React from 'react';
import { motion } from 'motion/react';
import { Target, Lightbulb, Users, ShieldCheck, HeartHandshake, TrendingUp, Cpu, Server, Network } from 'lucide-react';

const timeline = [
  { year: 'Phase 1', title: 'Planning', desc: 'Strategic blueprinting and market analysis.' },
  { year: 'Phase 2', title: 'Growth', desc: 'Expanding capabilities and technical team.' },
  { year: 'Phase 3', title: 'Innovation', desc: 'Integrating modern automation and cloud tech.' },
  { year: 'Phase 4', title: 'Expansion', desc: 'Reaching new industries and enterprise clients.' },
  { year: 'Today', title: 'Trusted Partner', desc: 'Recognized leader in IT and Security Solutions.' },
];

const values = [
  { icon: <Lightbulb size={24}/>, name: 'Innovation' },
  { icon: <ShieldCheck size={24}/>, name: 'Integrity' },
  { icon: <Target size={24}/>, name: 'Quality' },
  { icon: <HeartHandshake size={24}/>, name: 'Commitment' },
  { icon: <Users size={24}/>, name: 'Customer Satisfaction' },
  { icon: <TrendingUp size={24}/>, name: 'Trust' },
];

const industries = [
  'Manufacturing', 'Healthcare', 'Education', 'Retail', 'Government', 
  'Hospitality', 'Corporate Offices', 'Banking', 'Warehouses', 'Residential Communities'
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-light-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Company Overview */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl relative">
              <img src="https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" alt="About Innosys" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-primary-900/20"></div>
            </div>
            <div className="absolute -bottom-8 -right-8 glass-panel p-6 rounded-2xl shadow-xl hidden md:block max-w-xs">
              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 bg-accent-500 rounded-full flex items-center justify-center text-white">
                  <Cpu size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary-900">Future-Ready</h4>
                  <p className="text-sm text-slate-600">Scalable IT Solutions</p>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-900 mb-6">
              About <span className="text-accent-600">Innosys Infotech</span>
            </h2>
            <p className="text-slate-600 text-lg mb-6 leading-relaxed">
              Innosys Infotech is committed to delivering innovative IT infrastructure, intelligent security systems and networking solutions that empower organizations to operate securely and efficiently.
            </p>
            <p className="text-slate-600 text-lg mb-8 leading-relaxed">
              We combine technology, expertise and customer-focused services to deliver reliable, scalable and future-ready solutions tailored to your unique business needs.
            </p>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-accent-500">
                <h4 className="font-bold text-primary-900 mb-2">Our Vision</h4>
                <p className="text-sm text-slate-600">To become one of India's most trusted technology partners delivering innovative, secure and future-ready IT solutions.</p>
              </div>
              <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm border-l-4 border-l-blue-600">
                <h4 className="font-bold text-primary-900 mb-2">Our Mission</h4>
                <p className="text-sm text-slate-600">To provide high-quality technology solutions that enhance security, productivity and operational efficiency.</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Company Journey */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-primary-900">Our <span className="text-accent-600">Journey</span></h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {timeline.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm text-center group hover:shadow-md hover:border-accent-500/30 transition-all"
              >
                <div className="text-accent-600 font-bold mb-2 group-hover:scale-110 transition-transform">{step.year}</div>
                <h4 className="font-bold text-primary-900 mb-2">{step.title}</h4>
                <p className="text-xs text-slate-500">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Values & Industries */}
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold text-primary-900 mb-8 text-center lg:text-left">Core Values</h3>
            <div className="grid grid-cols-2 gap-4">
              {values.map((val, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="flex items-center gap-3 bg-white p-4 rounded-lg shadow-sm border border-slate-50 hover:bg-slate-50 transition-colors"
                >
                  <div className="text-accent-600 bg-accent-500/10 p-2 rounded-md">{val.icon}</div>
                  <span className="font-semibold text-slate-700 text-sm">{val.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-primary-900 mb-8 text-center lg:text-left">Industries We Serve</h3>
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              {industries.map((industry, idx) => (
                <motion.span 
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-full text-sm font-medium hover:border-accent-500 hover:text-accent-600 transition-colors cursor-default"
                >
                  {industry}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
