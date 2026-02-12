import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, Database, Cpu, Shield, 
  BarChart3, Code, Globe, Settings 
} from 'lucide-react';

const Skills: React.FC = () => {
  const categories = [
    {
      title: "Power & Infrastructure",
      icon: Zap,
      skills: ["DC Power Systems", "Solar/PV", "UPS Maintenance", "DCIM Tools", "Energy Optimization"]
    },
    {
      title: "Data & ML Engineering",
      icon: Database,
      skills: ["Scikit-learn", "PyTorch", "ETL Processes", "Pandas", "Forecasting", "MLFlow"]
    },
    {
      title: "Software & DevOps",
      icon: Code,
      skills: ["Python", "SQL", "Docker", "GitHub Actions", "C++", "Agile"]
    },
    {
      title: "Networking & Security",
      icon: Shield,
      skills: ["Cisco Networking", "Firewalls", "VPN", "Ethical Hacking", "Incident Management"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Expertise</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {categories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-all group"
            >
              <div className="w-14 h-14 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                <category.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 text-slate-900">{category.title}</h3>
              <ul className="space-y-3">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-slate-600 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Tools Marquee/List */}
        <div className="mt-20 pt-10 border-t border-slate-200">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-widest mb-8">
            Advanced Toolset
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 opacity-60">
            {["Airflow", "Kafka", "DBT", "Spark", "Kubernetes", "AWS", "Tableau", "Streamlit"].map((tool) => (
              <span key={tool} className="text-xl font-bold text-slate-500 grayscale hover:grayscale-0 transition-all cursor-default">
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;