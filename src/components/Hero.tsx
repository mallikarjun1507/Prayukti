import React from 'react';
import { ArrowRight, Code2, Cpu, Globe } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-900">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center px-3 py-1 rounded-full border border-primary-500/30 bg-primary-500/10 text-primary-300 text-xs font-medium mb-6">
            <span className="flex h-2 w-2 rounded-full bg-primary-400 mr-2 animate-pulse"></span>
            Accepting New Projects for Q4 2024
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-8 leading-tight">
            We Build <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-purple-400">Digital Experiences</span> That Matter.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            NovaTech is a premier software consultancy transforming complex business challenges into elegant, scalable digital solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white text-slate-900 font-bold hover:bg-slate-100 transition-all flex items-center justify-center gap-2"
            >
              Start Your Project
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto px-8 py-4 rounded-full border border-slate-700 text-white font-medium hover:bg-slate-800 transition-all"
            >
              Explore Services
            </a>
          </div>

          {/* Floating Icons visual element */}
          <div className="mt-20 flex justify-center gap-8 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
             <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                  <Code2 className="w-6 h-6 text-blue-400" />
                </div>
                <span className="text-xs text-slate-500">Development</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                  <Cpu className="w-6 h-6 text-purple-400" />
                </div>
                <span className="text-xs text-slate-500">AI Solutions</span>
             </div>
             <div className="flex flex-col items-center gap-2">
                <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                  <Globe className="w-6 h-6 text-emerald-400" />
                </div>
                <span className="text-xs text-slate-500">Web Apps</span>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};
