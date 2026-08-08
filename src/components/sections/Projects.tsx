import React from 'react';
import { motion } from 'motion/react';
import { Building2, Calendar, CheckCircle2 } from 'lucide-react';

import airforceImg from '../../assets/images/regenerated_image_1786215084283.jpg';
import panchayatImg from '../../assets/images/regenerated_image_1786215085265.jpg';
import policeImg from '../../assets/images/regenerated_image_1786215085969.jpg';

const projects = [
  {
    title: 'City-Wide Surveillance System',
    desc: 'Implemented high-definition CCTV surveillance across major traffic junctions for improved civic security.',
    tech: 'IP Cameras, Fiber Optics, Central Control Room',
    status: 'Completed',
    year: '2023',
    img: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'State Hospital Networking Infrastructure',
    desc: 'Designed and deployed a resilient Wi-Fi and LAN network for a 500-bed government medical facility.',
    tech: 'Cisco Switches, Ruckus Wi-Fi, Structured Cabling',
    status: 'Completed',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'Public Office Biometric Integration',
    desc: 'Deployed centralized biometric attendance systems across 50+ government offices with cloud synchronization.',
    tech: 'Face Recognition, RFID, Cloud Server',
    status: 'Ongoing',
    year: '2024',
    img: 'https://images.unsplash.com/photo-1558089687-f282ffcbc126?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'
  },
  {
    title: 'School Networking & Security System Installation',
    desc: 'Installation of Security System, CCTV Surveillance across the Airforce School campus - Hindan, Ghaziabad, Uttar Pradesh',
    tech: 'CCTV Surveillance, Networking, Security System',
    status: 'Completed',
    year: '2024',
    img: airforceImg
  },
  {
    title: 'Panchayati Raaj CCTV Surveillance Installation',
    desc: 'Installation of Security System, CCTV Surveillance across the Bhadohi - Varanashi, Uttar Pradesh',
    tech: 'CCTV Surveillance, Security System',
    status: 'Completed',
    year: '2024',
    img: panchayatImg
  },
  {
    title: 'Police Security System Installation',
    desc: 'Installation of Security System, CCTV Surveillance across Noida Police Region & Bhadohi Police Region-  Uttar Pradesh',
    tech: 'CCTV Surveillance, Security System',
    status: 'Completed',
    year: '2024',
    img: policeImg
  }
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-primary-900 mb-4"
          >
            Our <span className="text-accent-600">Projects</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 text-lg max-w-2xl mx-auto"
          >
            Delivering robust, scalable, and highly secure technology implementations for various sector organizations.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-md hover:shadow-xl transition-shadow group flex flex-col"
            >
              <div className="relative h-48 overflow-hidden">
                <div className="absolute inset-0 bg-primary-900/40 z-10 group-hover:bg-transparent transition-colors duration-300"></div>
                <img src={proj.img} alt={proj.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute top-4 right-4 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-primary-900 flex items-center gap-1 shadow-sm">
                  <CheckCircle2 size={14} className="text-green-500"/>
                  {proj.status}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-primary-900 mb-2">{proj.title}</h3>
                <p className="text-slate-600 text-sm mb-4 flex-grow">{proj.desc}</p>
                
                <div className="space-y-2 mb-6">
                  <div className="flex items-start gap-2 text-xs text-slate-500">
                    <Building2 size={14} className="mt-0.5 text-accent-600" />
                    <span><strong className="text-slate-700">Tech:</strong> {proj.tech}</span>
                  </div>
                 
                </div>

              
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
