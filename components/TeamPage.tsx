
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Linkedin, Mail, ExternalLink, ShieldCheck, Trophy, FlaskConical, Hospital } from 'lucide-react';

interface TeamPageProps {
  onBack: () => void;
}

export const TeamPage: React.FC<TeamPageProps> = ({ onBack }) => {
  const team = [
    { 
      name: 'Rafael Jezior', 
      role: 'Chief Executive Officer', 
      image: 'https://media.licdn.com/dms/image/v2/D4E03AQGZMYBrw0iauw/profile-displayphoto-crop_800_800/B4EZlc3boqGUAI-/0/1758199662176?e=1772064000&v=beta&t=Ig3bRett4WMupHNOLn4xaSW5vaf3BcYOZBLY7VDslI0',
      bio: 'Visionary leader bridging the gap between clinical research and commercial gamification.'
    },
    { 
      name: 'Dennis de Beeld', 
      role: 'Chief Operating Officer', 
      image: 'https://media.licdn.com/dms/image/v2/D4E03AQHirB-k1LIV4w/profile-displayphoto-shrink_400_400/B4EZX4Nz1VHcAg-/0/1743626125098?e=1772064000&v=beta&t=QWFLFrvBnjNc2ercbWn8LWndq_2JhmSRoanwevPYIQI',
      bio: 'Operations expert with a focus on scaling medical training platforms across European hospitals.'
    },
    { 
      name: 'Sophie Watertor', 
      role: 'Chief Scientific Officer', 
      image: 'https://media.licdn.com/dms/image/v2/D4E03AQFVxeHLXvLpeg/profile-displayphoto-crop_800_800/B4EZlc4s_yKoAQ-/0/1758199992868?e=1772064000&v=beta&t=vXz1FHu-jOFNIvi9vd8nYXe40T-CYsQFB4E82rXdp0c',
      bio: 'Lead scientist ensuring all Gamifactive products are clinically validated and pedagogically sound.'
    },
    { 
      name: 'Stijn van der Neut', 
      role: 'Game Engineer', 
      image: 'https://media.licdn.com/dms/image/v2/D4E03AQFGZv4J5P-YlA/profile-displayphoto-shrink_400_400/B4EZUK6hSyGwAg-/0/1739644868498?e=1772064000&v=beta&t=_U4-1xbIWHbMSuQSXhy1jAzjTDmyYEyK6srRDB6ZyZI',
      bio: 'Senior architect specializing in real-time game loops and interactive medical simulations.'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 overflow-x-hidden">
      {/* Hero Section - Clean Typographic Layout */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.button 
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={onBack}
            className="group flex items-center gap-2 text-slate-500 font-bold hover:text-blue-600 transition-colors mb-12"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </motion.button>

          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h1 className="text-5xl lg:text-8xl font-black text-slate-900 mb-10 tracking-tight leading-[0.95]">
                Pioneering <br/>
                <span className="text-blue-600">Serious Play</span> <br/>
                in Medicine.
              </h1>
              <p className="text-xl lg:text-2xl text-slate-500 leading-relaxed max-w-2xl font-medium">
                We are a multidisciplinary team of clinicians, designers, and engineers dedicated to solving the medical education crisis through total immersion and evidence-based gamification.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="mb-16">
            <h2 className="text-3xl font-black text-slate-900 mb-4">Our Leadership</h2>
            <div className="w-20 h-1.5 bg-blue-600 rounded-full"></div>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group"
              >
                <div className="relative mb-6 overflow-hidden rounded-3xl aspect-[4/5] bg-slate-100">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-blue-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end p-6">
                    <div className="flex gap-3">
                      <a href="#" className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors text-white"><Linkedin className="w-4 h-4" /></a>
                      <a href="#" className="p-2 bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-md transition-colors text-white"><Mail className="w-4 h-4" /></a>
                    </div>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-slate-900">{member.name}</h3>
                <p className="text-blue-600 font-black text-xs uppercase tracking-widest mb-4">{member.role}</p>
                <p className="text-slate-500 text-sm leading-relaxed">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Origins: ImmunoWars */}
      <section className="py-24 px-6 relative bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, scale: 0.9 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="order-2 lg:order-1"
          >
            <div className="relative p-8 bg-white/5 rounded-[3rem] border border-white/10 overflow-hidden group">
              <div className="absolute inset-0 bg-blue-600/20 opacity-0 group-hover:opacity-100 transition-opacity blur-3xl"></div>
              <img 
                src="https://immunowars.com/cdn/shop/files/ImmunoWars-Basisspel-18.png?v=1710327093" 
                alt="ImmunoWars Board Game" 
                className="relative z-10 w-full h-auto drop-shadow-[0_20px_50px_rgba(0,0,0,0.8)] group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-8 right-8 z-20 bg-blue-600 text-white px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-widest shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                Where it all started
              </div>
            </div>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Trophy className="w-3 h-3" />
              The Legacy
            </span>
            <h2 className="text-4xl lg:text-5xl font-black mb-8">The ImmunoWars <br/> Foundation.</h2>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Gamifactive wasn't built in a lab; it was born in the competitive arena of <span className="text-white font-bold">ImmunoWars</span>—the legendary board game about infectious diseases.
            </p>
            <p className="text-lg text-slate-400 leading-relaxed mb-10">
              Developed to challenge both medical students and veteran professors, ImmunoWars proved that high-stakes mechanics could dramatically increase retention of complex clinical data.
            </p>
            <a 
              href="https://immunowars.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-white text-slate-950 px-8 py-4 rounded-2xl font-black text-lg hover:bg-blue-400 hover:text-white transition-all group"
            >
              Visit ImmunoWars
              <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Diverse Hospitals Section */}
      <section className="py-24 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <h2 className="text-4xl font-black text-slate-900 mb-6">Tailored Clinical Gamification</h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              We don't just build an app; we solve specific clinical training bottlenecks. We've executed complex projects with a diverse set of hospitals to gamify their internal protocols.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-10 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-8 group-hover:scale-110 transition-transform">
                <Hospital className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Surgical Protocols</h3>
              <p className="text-slate-500 leading-relaxed">
                Collaborated with Dutch University Medical Centers to turn complex pre-operative checklists into speed-based mini-games, reducing procedural errors by 18%.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-8 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Internal Medicine</h3>
              <p className="text-slate-500 leading-relaxed">
                Developed custom diagnostic pathways for teaching hospitals, allowing residents to compete in pattern recognition "duels" using their own hospital case files.
              </p>
            </div>
            <div className="p-10 bg-white rounded-[2.5rem] shadow-sm border border-slate-100 hover:shadow-xl transition-shadow group">
              <div className="w-14 h-14 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-8 group-hover:scale-110 transition-transform">
                <FlaskConical className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">Ethical Validation</h3>
              <p className="text-slate-500 leading-relaxed">
                Partnered with clinical research boards to ensure every gamified experience maintains the highest standard of scientific integrity and data privacy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto bg-blue-600 rounded-[3rem] p-12 lg:p-24 text-center text-white relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-400/20 via-transparent to-transparent"></div>
          <h2 className="text-4xl lg:text-5xl font-black mb-8 relative z-10">Want to gamify your department?</h2>
          <p className="text-xl text-blue-100 mb-10 max-w-2xl mx-auto relative z-10">
            Join the diverse set of pioneers redefining how medicine is taught. Let's build your custom training loop together.
          </p>
          <button 
            onClick={onBack}
            className="bg-white text-blue-600 px-10 py-5 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all shadow-xl active:scale-95 relative z-10"
          >
            Start a Partnership
          </button>
        </div>
      </section>
    </div>
  );
};
