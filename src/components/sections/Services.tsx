import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Network, Fingerprint, Server, Wrench, Flame, Monitor, Building2, MapPin } from 'lucide-react';

const services = [
  {
    title: 'CCTV Surveillance',
    description: 'Professional CCTV surveillance systems for offices, industries, schools, hospitals, residential complexes and commercial establishments with remote monitoring and advanced security.',
    icon: <ShieldCheck size={32} className="text-accent-500" />
  },
  {
    title: 'Networking & Structured Cabling',
    description: 'Design and implementation of reliable LAN, WAN, Fiber Optic, Structured Cabling, Wi-Fi and enterprise networking solutions.',
    icon: <Network size={32} className="text-accent-500" />
  },
  {
    title: 'Access Control & Biometrics',
    description: 'Smart attendance systems, biometric access control, face recognition, RFID and visitor management solutions.',
    icon: <Fingerprint size={32} className="text-accent-500" />
  },
  {
    title: 'IT Infrastructure & Automation',
    description: 'Servers, storage, cloud integration, virtualization, system integration and office automation solutions.',
    icon: <Server size={32} className="text-accent-500" />
  },
  {
    title: 'Annual Maintenance Contract (AMC)',
    description: 'Comprehensive maintenance and technical support ensuring uninterrupted business operations with preventive maintenance and quick response.',
    icon: <Wrench size={32} className="text-accent-500" />
  },
  {
    title: 'Fire Alarm & Fire Safety Systems',
    description: 'Advanced fire detection and alarm systems for offices, industries, schools, hospitals, commercial buildings and residential complexes with reliable early-warning protection.',
    icon: <Flame size={32} className="text-accent-500" />
  },
  {
    title: 'Video Door Phone & Intercom Systems',
    description: 'Secure communication and visitor verification solutions including video door phones, IP intercoms, audio intercoms and building communication systems.',
    icon: <Monitor size={32} className="text-accent-500" />
  },
  {
    title: 'Home & Building Automation',
    description: 'Smart automation solutions for lighting, security, access, energy management and connected devices, creating safer, smarter and more efficient buildings.',
    icon: <Building2 size={32} className="text-accent-500" />
  },
  {
    title: 'GPS Tracking & Fleet Management',
    description: 'Real-time GPS tracking and fleet management solutions for cars, commercial vehicles and business fleets with location monitoring, route tracking and operational visibility.',
    icon: <MapPin size={32} className="text-accent-500" />
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-900 mb-4"
          >
            Our <span className="text-accent-600">Services</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg"
          >
            Delivering advanced and reliable solutions to help your business operate securely, efficiently, and intelligently.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-slate-50 rounded-2xl p-8 border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group"
            >
              <div className="w-16 h-16 rounded-xl bg-primary-900/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:bg-primary-900">
                <div className="group-hover:text-white transition-colors duration-300">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold text-primary-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-300">{service.description}</p>
               {/* <a href="#contact" className="inline-flex items-center text-accent-600 font-semibold group-hover:text-primary-900 transition-colors">
                Learn More <span className="ml-2 group-hover:translate-x-2 transition-transform">→</span>
              </a>*/}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
