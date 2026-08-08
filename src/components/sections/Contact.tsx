import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="bg-white">
      {/* CTA Banner */}
      <div className="bg-gradient-to-r from-primary-900 to-primary-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="absolute right-0 top-0 w-64 h-64 bg-accent-500 rounded-full blur-[100px] opacity-20 pointer-events-none"></div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready to Secure Your Business?</h2>
              <p className="text-slate-300 text-lg max-w-xl">Contact us today to discuss your infrastructure and security needs. We offer free consultations and tailored site assessments.</p>
            </div>
            <button 
              onClick={() => document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-accent-500 text-primary-900 px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:scale-105 transition-all shadow-lg"
            >
              Request a Free Consultation
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Contact Details & Map */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-primary-900 mb-6">Get In <span className="text-accent-600">Touch</span></h2>
            <p className="text-slate-600 mb-10">We're here to help and answer any question you might have. We look forward to hearing from you.</p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-500/10 flex items-center justify-center text-accent-600 shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary-900">Head Office</h4>
                  <p className="text-slate-600">C-78, Sector-2, Noida,<br/>Gautam Buddha Nagar<br/>Uttar Pradesh, India 201301</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-500/10 flex items-center justify-center text-accent-600 shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary-900">Call Us</h4>
                  <p className="text-slate-600">+91 7827247617, 9311308683, 9873692286<br/>+0120-4314138</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-500/10 flex items-center justify-center text-accent-600 shrink-0">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary-900">Email Us</h4>
                  <p className="text-slate-600">innosysncr@gmail.com </p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-accent-500/10 flex items-center justify-center text-accent-600 shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-primary-900">Working Hours</h4>
                  <p className="text-slate-600">Mon - Sat: 9:00 AM - 7:00 PM <br/> Sunday: Closed (24/7 Support for AMC clients)</p>
                </div>
              </div>
            </div>
          </motion.div>
           <motion.div 
            id="contact-form"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8"
          >
            {/* Map Embed */}
            <div className="h-64 bg-slate-200 rounded-xl overflow-hidden relative border border-slate-300 group">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d112061.09262729957!2d77.14652945!3d28.6331308!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b715389640!2sNew%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1715424563812!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
              <div className="absolute inset-0 bg-primary-900/0 pointer-events-none transition-colors group-hover:bg-primary-900/5"></div>
            </div>
          </motion.div>

          {/* Contact Form */}
           {/* Contact Form 
          <motion.div 
            id="contact-form"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8"
          >
            <h3 className="text-2xl font-bold text-primary-900 mb-6">Send Us a Message</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Your Name *</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all" placeholder="John Doe" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
                  <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number *</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all" placeholder="+91 9876543210" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all" placeholder="Your Company Ltd." />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Service Required</label>
                <select className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all bg-white">
                  <option>CCTV Surveillance</option>
                  <option>Networking & Wi-Fi</option>
                  <option>IT Infrastructure</option>
                  <option>Access Control & Biometrics</option>
                  <option>Annual Maintenance Contract</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Your Message *</label>
                <textarea rows={4} className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:border-accent-500 focus:ring-2 focus:ring-accent-500/20 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>
              <div className="pt-2 flex flex-col sm:flex-row gap-4">
                <button type="button" className="flex-1 flex items-center justify-center gap-2 bg-primary-900 text-white px-6 py-3.5 rounded-lg font-bold hover:bg-primary-800 transition-colors">
                  <Send size={18} />
                  Send Message
                </button>
                <button type="button" className="flex-1 flex items-center justify-center gap-2 bg-transparent text-primary-900 border-2 border-primary-900 px-6 py-3.5 rounded-lg font-bold hover:bg-slate-50 transition-colors">
                  Get Quote
                </button>
              </div>
            </form>
          </motion.div> */}

        </div>
      </div>
    </section>
  );
}
