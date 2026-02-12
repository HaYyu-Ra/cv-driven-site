import React from 'react';
import { motion } from 'framer-motion';
import { User, Target, MapPin } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { label: 'Uptime', value: '99.9%', icon: Target },
    { label: 'Location', value: 'Ethiopia', icon: MapPin },
    { label: 'Industry', value: 'Telecom', icon: User },
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
            <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-8" />
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center group hover:bg-white hover:shadow-lg transition-all"
              >
                <div className="inline-flex p-3 rounded-xl bg-white text-blue-600 mb-4 shadow-sm group-hover:scale-110 transition-transform">
                  <stat.icon size={24} />
                </div>
                <div className="text-2xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-slate-500 text-sm font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="prose prose-lg max-w-none text-slate-600 leading-relaxed"
          >
            <p className="mb-6">
              I am a dynamic and results-driven professional with over a decade of experience in 
              telecommunications, power systems management, and software engineering. My expertise 
              lies at the intersection of infrastructure stability and data intelligence.
            </p>
            <p className="mb-6">
              At <strong>EthioTelecom</strong>, I have spearheaded initiatives to optimize DC power 
              infrastructure and ensure critical data center operations remain resilient. Beyond hardware, 
              I am deeply passionate about <strong>Machine Learning</strong> and <strong>Data Engineering</strong>, 
              applying data-driven forecasting to improve energy efficiency and operational performance.
            </p>
            <p>
              My goal is to bridge the gap between robust physical infrastructure and intelligent 
              digital systems, ensuring scalability, security, and sustainability in every project I lead.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;