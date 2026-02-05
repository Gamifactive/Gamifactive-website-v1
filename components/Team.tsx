
import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface TeamProps {
  onSeeAll: () => void;
}

export const Team: React.FC<TeamProps> = ({ onSeeAll }) => {
  const team = [
    { name: 'Rafael Jezior', role: 'Chief Executive Officer', image: 'https://media.licdn.com/dms/image/v2/D4E03AQGZMYBrw0iauw/profile-displayphoto-crop_800_800/B4EZlc3boqGUAI-/0/1758199662176?e=1772064000&v=beta&t=Ig3bRett4WMupHNOLn4xaSW5vaf3BcYOZBLY7VDslI0' },
    { name: 'Dennis de Beeld', role: 'Chief Operating Officer', image: 'https://media.licdn.com/dms/image/v2/D4E03AQHirB-k1LIV4w/profile-displayphoto-shrink_400_400/B4EZX4Nz1VHcAg-/0/1743626125098?e=1772064000&v=beta&t=QWFLFrvBnjNc2ercbWn8LWndq_2JhmSRoanwevPYIQI' },
    { name: 'Sophie Watertor', role: 'Chief Scientific Officer', image: 'https://media.licdn.com/dms/image/v2/D4E03AQFVxeHLXvLpeg/profile-displayphoto-crop_800_800/B4EZlc4s_yKoAQ-/0/1758199992868?e=1772064000&v=beta&t=vXz1FHu-jOFNIvi9vd8nYXe40T-CYsQFB4E82rXdp0c' },
    { name: 'Stijn van der Neut', role: 'Game Engineer', image: 'https://media.licdn.com/dms/image/v2/D4E03AQFGZv4J5P-YlA/profile-displayphoto-shrink_400_400/B4EZUK6hSyGwAg-/0/1739644868498?e=1772064000&v=beta&t=_U4-1xbIWHbMSuQSXhy1jAzjTDmyYEyK6srRDB6ZyZI' },
  ];

  return (
    <section id="team" className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider mb-4">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              Backed by experts from AMC & LUMC
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold text-blue-950">Meet the pioneers.</h2>
          </div>
          <button 
            onClick={onSeeAll}
            className="flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
          >
            See full team
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
          {team.map((member, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="text-center group cursor-pointer"
              onClick={onSeeAll}
            >
              <div className="relative inline-block mb-6">
                <div className="absolute inset-0 bg-blue-900 rounded-full scale-105 opacity-0 group-hover:opacity-10 transition-all duration-300"></div>
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-40 h-40 rounded-full grayscale group-hover:grayscale-0 transition-all duration-500 object-cover border-4 border-slate-50 shadow-lg"
                />
              </div>
              <h3 className="text-xl font-bold text-blue-950 group-hover:text-blue-700 transition-colors">{member.name}</h3>
              <p className="text-slate-500 font-medium">{member.role}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
