
import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldAlert, 
  Layers, 
  Brain, 
  Scan, 
  Waves, 
  Stethoscope, 
  HeartPulse,
} from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  const disciplines = [
    { 
      name: 'Dermatology', 
      icon: <Layers className="w-8 h-8 text-orange-600" />, 
      color: 'bg-orange-50',
      description: 'Master pattern recognition for complex skin conditions.',
      examples: ['Xerosis', 'Psoriasis', 'Basal Cell Carcinoma']
    },
    { 
      name: 'Neurology', 
      icon: <Brain className="w-8 h-8 text-purple-600" />, 
      color: 'bg-purple-50',
      description: 'Identify neuro-degenerative markers and acute anomalies.',
      examples: ['Parkinson’s gait', 'Stroke MRI', 'Tremor patterns']
    },
    { 
      name: 'Radiology', 
      icon: <Scan className="w-8 h-8 text-blue-600" />, 
      color: 'bg-blue-50',
      description: 'Detect critical findings in X-rays, CTs, and MRI scans.',
      examples: ['Pneumothorax', 'Bone Fractures', 'Nodule Detection']
    },
    { 
      name: 'Echoscopy', 
      icon: <Waves className="w-8 h-8 text-cyan-600" />, 
      color: 'bg-cyan-50',
      description: 'Analyze real-time ultrasound and heart-valve motion.',
      examples: ['Valve Stenosis', 'Fetal Positioning', 'Fluid Pockets']
    },
    { 
      name: 'Endoscopy', 
      icon: <Stethoscope className="w-8 h-8 text-emerald-600" />, 
      color: 'bg-emerald-50',
      description: 'Screen for mucosal lesions and internal abnormalities.',
      examples: ['Polyps', 'Gastritis', 'Barrett’s Esophagus']
    },
    { 
      name: 'Women\'s Health', 
      icon: <HeartPulse className="w-8 h-8 text-rose-600" />, 
      color: 'bg-rose-50',
      description: 'Specialized screening for gynecological and breast health.',
      examples: ['Mammography', 'Cervical Screening', 'Endometriosis']
    },
  ];

  return (
    <section id="why" className="py-24 px-6 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-16 items-start mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:w-2/5"
          >
            <div className="flex items-center gap-3 mb-6 text-red-600 bg-red-50 w-fit px-4 py-2 rounded-2xl border border-red-100">
              <ShieldAlert className="w-5 h-5" />
              <span className="font-bold text-sm">THE CHALLENGE</span>
            </div>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-[1.2] mb-8">
              <span className="text-red-600">44%</span> of medical errors come from misdiagnosis.
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Traditional medical education lacks high-frequency visual stimulation. Skinder uses the "Anki" effect combined with gaming loops to build subconscious diagnostic intuition across every major clinical discipline.
            </p>
            <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
              <h4 className="font-bold text-slate-900 mb-2">High-Frequency Learning</h4>
              <p className="text-sm text-slate-500 leading-relaxed">
                Our algorithm ensures you see the right patterns at the right intervals, converting short-term recognition into long-term clinical expertise.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:w-3/5 grid sm:grid-cols-2 gap-6"
          >
            {disciplines.map((discipline, idx) => (
              <div 
                key={idx}
                className="group p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 hover:bg-white hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500 hover:-translate-y-2"
              >
                <div className={`w-14 h-14 ${discipline.color} rounded-2xl flex items-center justify-center mb-6 shadow-inner group-hover:scale-110 transition-transform`}>
                  {discipline.icon}
                </div>
                <h3 className="text-xl font-black text-slate-900 mb-2">{discipline.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">
                  {discipline.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {discipline.examples.map((ex, i) => (
                    <span key={i} className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 bg-white border border-slate-200 px-2 py-1 rounded-md">
                      {ex}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Global Statistics Central Hero Section - Adjusted for "Less" scale */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative py-12 px-8 bg-blue-50/20 rounded-[3rem] border border-blue-600/20 shadow-sm max-w-5xl mx-auto"
        >
          <div className="grid md:grid-cols-3 gap-8 md:gap-4 text-center">
            <div className="flex flex-col items-center gap-2">
              <div className="text-4xl lg:text-5xl font-black text-blue-600 tracking-tighter">30k+</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] leading-tight">
                Verified Clinical<br/>Images
              </div>
            </div>
            
            <div className="flex flex-col items-center gap-2 relative">
              {/* Vertical divider for desktop */}
              <div className="hidden md:block absolute -left-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-blue-200/40 rounded-full"></div>
              
              <div className="text-4xl lg:text-5xl font-black text-blue-600 tracking-tighter">94%</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] leading-tight">
                Diagnostic<br/>Accuracy Growth
              </div>
              
              <div className="hidden md:block absolute -right-0 top-1/2 -translate-y-1/2 w-[1px] h-12 bg-blue-200/40 rounded-full"></div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="text-4xl lg:text-5xl font-black text-blue-600 tracking-tighter">20+</div>
              <div className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] leading-tight">
                Medical Center<br/>Partners
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
