
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Zap, Microscope, Database, Languages } from 'lucide-react';

interface RoadmapProps {
  onBack: () => void;
}

export const Roadmap: React.FC<RoadmapProps> = ({ onBack }) => {
  const milestones = [
    {
      quarter: 'Q1 2026',
      title: 'Skinder Beta Launch',
      status: 'Planned',
      category: 'Product',
      icon: <Zap className="w-5 h-5 text-amber-500" />,
      description: 'Official beta launch in collaboration with AMC and LUMC. Focus on Dermatology for the Dutch pilot market.',
      achievements: ['AMC & LUMC Partnership', 'English/Dutch Interface Support', 'Initial 2,500 User Cohort']
    },
    {
      quarter: 'Q2 2026',
      title: 'Data & Image Expansion',
      status: 'Planned',
      category: 'Clinical',
      icon: <Database className="w-5 h-5 text-blue-500" />,
      description: 'Massive expansion of the training dataset to increase diagnostic accuracy and pattern diversity.',
      achievements: ['30,000+ Verified Clinical Images', 'Advanced Recognition Algorithms', 'Specialist Peer-Validation']
    },
    {
      quarter: 'Q3 2026',
      title: 'AI Clinical Coach',
      status: 'Planned',
      category: 'Technology',
      icon: <Microscope className="w-5 h-5 text-indigo-500" />,
      description: 'Real-time feedback engine that explains why a diagnosis is likely based on specific visual markers.',
      achievements: ['Generative Explanation Engine', 'Individual Progress Analytics', 'Global Peer Leaderboards']
    },
    {
      quarter: 'Q4 2026',
      title: 'Radiology & Neurology',
      status: 'Planned',
      category: 'Multidisciplinary',
      icon: <Database className="w-5 h-5 text-emerald-500" />,
      description: 'Implementation of new medical disciplines: Radiology (X-ray/CT) and Neurology diagnostic loops.',
      achievements: ['Radiological Image Recognition', 'Neurological Case Studies', 'Interdisciplinary Learning Paths']
    },
    {
      quarter: '2027 & Beyond',
      title: 'International Scaling',
      status: 'Vision',
      category: 'Global',
      icon: <Languages className="w-5 h-5 text-slate-400" />,
      description: 'Global rollout and full adoption by international University Medical Centers and research institutions.',
      achievements: ['Global Market Expansion', 'Nationwide Dutch Coverage', 'EU & US Clinical Pilots']
    }
  ];

  return (
    <section className="pt-32 pb-24 px-6 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <motion.button 
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={onBack}
          className="group flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition-colors mb-12"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </motion.button>

        <div className="mb-20">
          <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight">
            The Roadmap to <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">Clinical Mastery</span>
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl leading-relaxed">
            From a dermatology pilot to the global standard in medical education. Join our journey in redefining how clinicians see.
          </p>
        </div>

        <div className="relative">
          {/* Vertical Line */}
          <div className="absolute left-6 top-4 bottom-4 w-1 bg-slate-200 rounded-full hidden md:block"></div>

          <div className="space-y-12">
            {milestones.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="relative md:pl-20"
              >
                {/* Timeline Dot */}
                <div className={`absolute left-[1.15rem] top-1.5 w-4 h-4 rounded-full border-4 border-white shadow-md z-10 hidden md:block ${
                  item.status === 'Live' ? 'bg-green-500' : 
                  item.status === 'In Progress' || item.status === 'Planned' ? 'bg-blue-500 ring-4 ring-blue-100' : 'bg-slate-300'
                }`}></div>

                <div className="glass border border-white/50 rounded-3xl p-8 hover:shadow-xl transition-all duration-500 hover:border-blue-200">
                  <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-white rounded-2xl shadow-sm">
                        {item.icon}
                      </div>
                      <div>
                        <span className="text-xs font-black text-blue-600 uppercase tracking-widest">{item.quarter}</span>
                        <h3 className="text-2xl font-bold text-slate-900">{item.title}</h3>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                        item.status === 'Live' ? 'bg-green-100 text-green-700' : 
                        item.status === 'Planned' ? 'bg-blue-100 text-blue-700' : 
                        'bg-slate-100 text-slate-500'
                      }`}>
                        {item.status}
                      </span>
                      <span className="px-3 py-1 bg-slate-100 text-slate-500 rounded-full text-[10px] font-bold uppercase tracking-wider">
                        {item.category}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="grid sm:grid-cols-2 gap-3">
                    {item.achievements.map((ach, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm text-slate-500 font-medium">
                        <CheckCircle2 className={`w-4 h-4 ${item.status === 'Live' ? 'text-green-500' : 'text-slate-300'}`} />
                        {ach}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-24 p-12 bg-blue-900 rounded-[3rem] text-center text-white relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <h2 className="text-3xl font-bold mb-6 relative z-10">Want to help build our roadmap?</h2>
          <p className="text-blue-100 mb-8 max-w-md mx-auto relative z-10">
            We prioritize features based on direct medical feedback. Become part of our early-access partnership program today.
          </p>
          <button 
            onClick={() => onBack()}
            className="bg-white text-blue-900 px-8 py-4 rounded-xl font-bold hover:bg-blue-50 transition-all relative z-10"
          >
            Contact Product Team
          </button>
        </div>
      </div>
    </section>
  );
};
