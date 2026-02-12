import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

const Experience: React.FC = () => {
  const jobs = [
    {
      title: "Power Specialist",
      subtitle: "Data Center and Core Site Management",
      company: "EthioTelecom",
      location: "Ethiopia",
      dates: "Sep 2022 – Present",
      achievements: [
        "Reduced energy waste by 15% through advanced monitoring and maintenance (O&M) of DC power systems.",
        "Ensured 99.9% uptime for critical data center operations involving solar and UPS infrastructure.",
        "Enhanced safety compliance by 20% by enforcing OSHA/ISO standards for power equipment.",
        "Optimized DC power asset utilization by 25% using DCIM tools and vendor partnerships."
      ]
    },
    {
      title: "Power Performance Specialist",
      subtitle: "Network Division",
      company: "EthioTelecom",
      location: "Ethiopia",
      dates: "Jan 2018 – Aug 2022",
      achievements: [
        "Led performance analysis for network-wide power infrastructure.",
        "Implemented data-driven predictive maintenance for remote sites.",
        "Coordinated with regional teams to resolve critical power failures."
      ]
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Professional Journey</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full" />
          </div>
          <p className="text-slate-500 max-w-md">
            A decade of progressive experience in large-scale telecommunications and power infrastructure.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {jobs.map((job, idx) => (
            <motion.div
              key={job.title + job.dates}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="relative pl-8 md:pl-12 pb-16 last:pb-0 group"
            >
              {/* Timeline Line */}
              <div className="absolute left-0 top-0 h-full w-px bg-slate-200 group-last:bg-transparent" />
              
              {/* Timeline Dot */}
              <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-blue-600 ring-4 ring-blue-50" />

              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 hover:border-blue-100 transition-colors shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                    <p className="text-blue-600 font-medium">{job.subtitle}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-slate-500 bg-white px-4 py-1.5 rounded-full border border-slate-100">
                    <Calendar size={14} />
                    {job.dates}
                  </div>
                </div>

                <div className="flex items-center gap-4 text-sm text-slate-500 mb-6">
                  <div className="flex items-center gap-1">
                    <Briefcase size={14} />
                    {job.company}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin size={14} />
                    {job.location}
                  </div>
                </div>

                <ul className="space-y-3">
                  {job.achievements.map((item, i) => (
                    <li key={i} className="flex gap-3 text-slate-600 leading-relaxed">
                      <span className="text-blue-400 mt-1.5">•</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;