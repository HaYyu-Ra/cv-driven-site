import React from 'react';
import { Github, Linkedin, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-slate-50 py-12 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <div className="text-xl font-bold text-slate-900 mb-2">HAYYU RAGEA</div>
            <p className="text-slate-500 text-sm max-w-xs">
              Empowering telecommunications through stable power and intelligent data systems.
            </p>
          </div>

          <div className="flex gap-4">
            <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Github size={20} />
            </a>
            <a href="mailto:hayyu.ragea@gmail.com" className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
          <p>© {year} Hayyu Ragea Chewaka. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500" /> in Ethiopia
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;