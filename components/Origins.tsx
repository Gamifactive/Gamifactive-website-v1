
import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Sparkles, Building2, Sword } from 'lucide-react';

export const Origins: React.FC = () => {
  return (
    <section className="py-24 px-6 relative overflow-hidden bg-slate-950 text-white">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500 rounded-full blur-[120px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Sword className="w-3 h-3" />
              The Heritage
            </div>
            <h2 className="text-4xl lg:text-5xl font-black mb-8 leading-tight">
              Born on the <span className="text-blue-400">Battlefield</span> of the Immune System.
            </h2>
            <p className="text-xl text-slate-300 mb-8 leading-relaxed">
              Gamifactive didn't start in a sterile boardroom. It started with <span className="font-bold text-white">ImmunoWars</span>—the critically acclaimed board game about infectious diseases that challenged students and professors alike.
            </p>
            <p className="text-lg text-slate-400 mb-10">
              We proved that games could be more than entertainment; they could be powerful clinical tools. Today, we translate that same "Serious Play" philosophy into digital diagnostic training.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a 
                href="https://immunowars.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-white text-slate-950 px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-400 hover:text-white transition-all group"
              >
                Explore ImmunoWars
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Visual Composition */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative p-6 bg-white/5 rounded-[3rem] border border-white/10 overflow-hidden group"
            >
              <div className="absolute inset-0 bg-blue-500/10 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl"></div>
              <img 
                src="https://immunowars.com/cdn/shop/files/ImmunoWars-Basisspel-18.png?v=1710327093" 
                alt="ImmunoWars Board Game" 
                className="w-full h-auto drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-6 right-6 bg-blue-600/90 backdrop-blur-md text-white px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/20">
                The Original Board Game
              </div>
            </motion.div>

            <div className="grid sm:grid-cols-2 gap-6">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2.5 bg-indigo-500/20 rounded-xl text-indigo-400 group-hover:scale-110 transition-transform">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">Hospital Projects</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Partnered with diverse hospitals to gamify specific training needs—from surgical protocols to ER speed-tests.
                </p>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="p-6 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-colors group"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-2.5 bg-blue-500/20 rounded-xl text-blue-400 group-hover:scale-110 transition-transform">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold">Custom Mechanics</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Tailored game loops that turn dry clinical guidelines into high-retention, addictive experiences.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
