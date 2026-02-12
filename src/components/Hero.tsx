import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -z-10 w-2/3 h-full opacity-10">
        <img 
          src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6965e073-071a-4b5b-b298-a3c5228bc94c/hero-bg-3f7f6e63-1770888614692.webp" 
          alt="Background" 
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-100 rounded-full blur-3xl opacity-30 -z-10 animate-pulse" />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
              </span>
              Available for new projects
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-tight mb-6">
              Optimizing <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Power & Data</span> Systems
            </h1>
            
            <p className="text-xl text-slate-600 mb-10 max-w-lg leading-relaxed">
              Power Specialist, Data Engineer, and ML Expert focused on delivering high-availability infrastructure and data-driven intelligence.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-10">
              <a 
                href="#experience" 
                className="group flex items-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-2xl font-semibold hover:bg-slate-800 transition-all shadow-xl hover:-translate-y-1"
              >
                View Experience
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <div className="flex items-center gap-3 ml-2">
                <a href="#" className="p-3 bg-white border border-slate-200 rounded-xl hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                  <Linkedin size={24} />
                </a>
                <a href="#" className="p-3 bg-white border border-slate-200 rounded-xl hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                  <Github size={24} />
                </a>
                <a href="mailto:hayyu.ragea@gmail.com" className="p-3 bg-white border border-slate-200 rounded-xl hover:text-blue-600 hover:border-blue-200 transition-all shadow-sm">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative justify-self-center md:justify-self-end"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              {/* Profile Image Wrapper */}
              <div className="absolute inset-0 rounded-[2.5rem] bg-gradient-to-br from-blue-600 to-cyan-400 rotate-6 shadow-2xl" />
              <img 
                src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/6965e073-071a-4b5b-b298-a3c5228bc94c/profile-photo-1cff0308-1770888615136.webp" 
                alt="Hayyu Ragea Chewaka" 
                className="absolute inset-0 w-full h-full object-cover rounded-[2.5rem] -rotate-3 transition-transform hover:rotate-0 duration-500"
              />
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 animate-bounce-slow">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-2 rounded-lg text-green-600">
                    <Zap size={24} />
                  </div>
                  <div>
                    <div className="font-bold text-slate-900">10+ Years</div>
                    <div className="text-sm text-slate-500">Professional Exp.</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-slate-400" size={32} />
      </div>
    </section>
  );
};

export default Hero;