import React from 'react';
import { motion } from 'motion/react';
import { Award, UserCheck, Clock, Shield, Settings, DollarSign, Headphones, CheckCircle } from 'lucide-react';

const reasons = [
  { title: 'Experienced Professionals', icon: <UserCheck size={28} /> },
  { title: 'Certified Engineers', icon: <Award size={28} /> },
  { title: 'Reliable Support', icon: <Headphones size={28} /> },
  { title: 'Latest Technologies', icon: <Settings size={28} /> },
  { title: 'Customized Solutions', icon: <Settings size={28} /> },
  { title: 'Competitive Pricing', icon: <DollarSign size={28} /> },
  { title: '24×7 Technical Assistance', icon: <Clock size={28} /> },
  { title: 'Quality Assurance', icon: <Shield size={28} /> },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-primary-900 relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500 rounded-full blur-[150px]"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-[150px]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-4"
          >
            Why Choose <span className="text-accent-500">Us</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-400 text-lg max-w-2xl mx-auto"
          >
            Partnering with Innosys Infotech means choosing reliability, innovation, and unwavering commitment to your business's success.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.1)' }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center backdrop-blur-sm transition-all group"
            >
              <div className="w-14 h-14 mx-auto bg-accent-500/20 text-accent-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-accent-500 group-hover:text-primary-900 transition-all duration-300">
                {reason.icon}
              </div>
              <h3 className="text-white font-medium">{reason.title}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
