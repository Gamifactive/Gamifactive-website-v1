
import React from 'react';
import { motion } from 'framer-motion';
import { Database, ShieldCheck, Microscope, Users } from 'lucide-react';

interface SpecialistSectionProps {
  onOpenForm: () => void;
}

export const SpecialistSection: React.FC<SpecialistSectionProps> = ({ onOpenForm }) => {
  const benefits = [
    { icon: <Database className="w-5 h-5" />, text: "Scalable clinical datasets" },
    { icon: <ShieldCheck className="w-5 h-5" />, text: "Ethics-board approved" },
    { icon: <Microscope className="w-5 h-5" />, text: "Advanced AI validation" },
    { icon: <Users className="w-5 h-5" />, text: "Direct resident feedback" },
  ];

  return (
    <section id="specialist" className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto bg-blue-900 rounded-[3rem] p-8 lg:p-20 overflow-hidden relative shadow-2xl shadow-blue-900/40">
        {/* Abstract background graphics */}
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-blue-500/10 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center text-white">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-semibold tracking-wider text-blue-200 uppercase bg-blue-800 rounded-full">
              For Clinical Experts
            </span>
            <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">
              Help us train the <br/>doctors of tomorrow.
            </h2>
            <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-xl">
              We are expanding our proprietary dataset for AI-driven pattern recognition. Collaborate with us to turn your verified clinical images into life-saving training modules.
            </p>
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
              <button 
                onClick={onOpenForm}
                className="bg-white text-blue-900 px-8 py-4 rounded-xl text-lg font-bold hover:bg-blue-50 transition-all shadow-lg active:scale-95 whitespace-nowrap"
              >
                Data Partnership Form
              </button>
              <div className="flex flex-col gap-1">
                <p className="text-xs text-blue-300 font-bold uppercase tracking-widest">Scientific Integrity</p>
                <div className="flex gap-1 mt-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               {benefits.map((benefit, i) => (
                 <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-4 hover:bg-white/10 transition-all group"
                 >
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center text-blue-300 group-hover:scale-110 transition-transform">
                      {benefit.icon}
                    </div>
                    <p className="text-lg font-bold text-white leading-snug">
                      {benefit.text}
                    </p>
                 </motion.div>
               ))}
            </div>
            
            {/* Professional Data Visualization Accent */}
            <div className="mt-8 p-6 bg-indigo-500/10 rounded-2xl border border-indigo-400/20 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-[10px] font-black text-indigo-300 uppercase tracking-[0.2em] mb-1">Dataset Growth</span>
                <span className="text-2xl font-black text-white">+124%</span>
              </div>
              <div className="flex items-end gap-1 h-8">
                {[40, 60, 45, 80, 70, 95].map((h, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ height: 0 }}
                    whileInView={{ height: `${h}%` }}
                    className="w-1.5 bg-indigo-400 rounded-t-sm"
                  ></motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
