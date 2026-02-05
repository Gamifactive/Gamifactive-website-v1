
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, PlayCircle } from 'lucide-react';
import { Logo } from './Logo';

interface HeroProps {
  onPartnerClick: () => void;
  onRoadmapClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onPartnerClick, onRoadmapClick }) => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-sm font-bold tracking-wide text-indigo-700 uppercase bg-indigo-50 rounded-full border border-indigo-100">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Next-Gen Medical Training
          </div>
          <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.05] mb-8 tracking-tight">
            Play hard, learn fast, <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">save lives.</span>
          </h1>
          <p className="text-xl text-slate-600 mb-10 max-w-xl leading-relaxed">
            Master medical pattern recognition through gamified repetition. Train your clinical eye on thousands of verified cases with a simple swipe.
          </p>
          <div className="flex flex-col sm:flex-row gap-5">
            <button 
              onClick={onPartnerClick}
              className="group flex items-center justify-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-2xl text-lg font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95"
            >
              Partner with us
              <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={onRoadmapClick}
              className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-700 px-8 py-4 rounded-2xl text-lg font-bold hover:bg-slate-50 hover:border-slate-300 transition-all active:scale-95"
            >
              <PlayCircle className="w-5 h-5 text-indigo-500" />
              View Roadmap
            </button>
          </div>
          
          <div className="mt-12 flex items-center gap-4 text-sm text-slate-400 font-medium">
            <div className="flex -space-x-3">
              {[1,2,3].map(i => (
                <img key={i} src={`https://i.pravatar.cc/100?u=${i}`} className="w-10 h-10 rounded-full border-2 border-white" alt="User" />
              ))}
            </div>
            <span>Trusted by 2,000+ medical residents</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative flex flex-col items-center lg:items-end"
        >
          {/* Phone Mockup Frame */}
          <div className="relative w-[320px] h-[640px] bg-slate-950 rounded-[3.5rem] p-3 border-[10px] border-slate-900 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] ring-1 ring-slate-800">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-slate-900 rounded-b-3xl z-30"></div>
            
            <div className="relative h-full w-full bg-slate-50 rounded-[2.5rem] overflow-hidden flex flex-col">
              {/* Internal App UI Header */}
              <div className="pt-10 px-6 pb-4 flex justify-between items-center bg-white border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Logo className="h-6" />
                </div>
                <div className="flex items-center gap-1 bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                  <span className="text-blue-600 text-[10px] font-black tracking-tighter uppercase">🏆 LEVEL 33</span>
                </div>
              </div>

              {/* Game UI */}
              <div className="flex-1 p-5 flex flex-col justify-center gap-6 relative">
                <div className="text-center">
                  <h3 className="text-lg font-extrabold text-slate-900">Diagnosis Task</h3>
                  <p className="text-xs text-slate-400 font-medium">Is this Parkinson's?</p>
                </div>

                <div className="relative flex-1 flex items-center justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key="card"
                      initial={{ rotate: 0, x: 0, opacity: 1 }}
                      animate={{ 
                        x: [0, 40, -40, 160], 
                        rotate: [0, 5, -5, 20],
                        opacity: [1, 1, 1, 0]
                      }}
                      transition={{ 
                        duration: 3, 
                        repeat: Infinity,
                        repeatDelay: 1,
                        times: [0, 0.2, 0.4, 1]
                      }}
                      className="w-full aspect-[4/5] bg-white rounded-3xl swipper-shadow border border-slate-100 overflow-hidden flex flex-col z-10"
                    >
                      <div className="flex-1 bg-slate-200 relative">
                        <img src="https://media.springernature.com/lw685/springer-static/image/chp%3A10.1007%2F978-981-99-6702-5_48/MediaObjects/600555_1_En_48_Fig3_HTML.png" className="w-full h-full object-cover" alt="Clinical Brain Scan" />
                        
                        {/* Swipe Indicators */}
                        <motion.div 
                          className="absolute top-4 left-4 border-4 border-green-500 rounded-lg px-2 py-1 rotate-[-15deg]"
                          animate={{ opacity: [0, 0, 1, 0] }}
                          transition={{ duration: 3, repeat: Infinity, times: [0, 0.25, 0.35, 1] }}
                        >
                          <span className="text-green-500 font-black text-xl">NORMAL</span>
                        </motion.div>
                        <motion.div 
                          className="absolute top-4 right-4 border-4 border-red-500 rounded-lg px-2 py-1 rotate-[15deg]"
                          animate={{ opacity: [0, 0, 0, 1] }}
                          transition={{ duration: 3, repeat: Infinity, times: [0, 0.4, 0.5, 1] }}
                        >
                          <span className="text-red-500 font-black text-xl">PATHOLOGY</span>
                        </motion.div>
                      </div>
                      <div className="p-4 bg-white">
                        <div className="h-2 w-full bg-slate-100 rounded-full mb-2">
                          <div className="h-full w-1/3 bg-indigo-500 rounded-full"></div>
                        </div>
                        <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                          <span>CASE 14/50</span>
                          <span>ACCURACY: 92%</span>
                        </div>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                  
                  {/* Decorative background cards */}
                  <div className="absolute inset-x-4 inset-y-8 bg-white/60 rounded-3xl border border-slate-100 translate-y-4 scale-95 -z-10"></div>
                  <div className="absolute inset-x-8 inset-y-12 bg-white/40 rounded-3xl border border-slate-100 translate-y-8 scale-90 -z-20"></div>
                </div>

                {/* Game Controls */}
                <div className="flex justify-center gap-6 pb-4">
                  <div className="w-14 h-14 rounded-full border-4 border-red-100 flex items-center justify-center text-red-500 text-2xl font-bold bg-white shadow-lg">✕</div>
                  <div className="w-14 h-14 rounded-full border-4 border-green-100 flex items-center justify-center text-green-500 text-2xl font-bold bg-white shadow-lg">✓</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Source Reference */}
          <div className="mt-4 px-4 text-center lg:text-right">
            <p className="text-[8px] leading-tight text-slate-400 uppercase tracking-widest font-bold">
              Image Source: <a href="https://link.springer.com/chapter/10.1007/978-981-99-6702-5_48" target="_blank" rel="noopener noreferrer" className="underline hover:text-indigo-500">Springer Link - 10.1007/978-981-99-6702-5_48</a>
            </p>
          </div>
          
          {/* External decorative blur */}
          <div className="absolute -top-10 -right-20 w-64 h-64 bg-blue-400/20 rounded-full blur-[100px]"></div>
          <div className="absolute -bottom-10 -left-20 w-64 h-64 bg-purple-400/20 rounded-full blur-[100px]"></div>
        </motion.div>
      </div>
    </section>
  );
};
