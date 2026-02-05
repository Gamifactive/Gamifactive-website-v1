
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { ProblemSolution } from './components/ProblemSolution';
import { SpecialistSection } from './components/SpecialistSection';
import { Team } from './components/Team';
import { FooterForm } from './components/FooterForm';
import { Roadmap } from './components/Roadmap';
import { TeamPage } from './components/TeamPage';
import { Origins } from './components/Origins';
import { Logo } from './components/Logo';

type View = 'home' | 'roadmap' | 'team';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');

  // Scroll to top when switching views
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [view]);

  return (
    <div className="relative min-h-screen">
      {/* Dynamic Background */}
      <div className="fixed inset-0 -z-20 mesh-bg"></div>
      
      <Navbar 
        onCtaClick={() => {
          setView('home');
          setTimeout(() => document.getElementById('partnership-form')?.scrollIntoView({ behavior: 'smooth' }), 100);
        }} 
        onLogoClick={() => setView('home')}
        onRoadmapClick={() => setView('roadmap')}
        onTeamClick={() => setView('team')}
        currentView={view}
      />
      
      <main className="relative z-10">
        {view === 'home' ? (
          <>
            <Hero 
              onPartnerClick={() => document.getElementById('partnership-form')?.scrollIntoView({ behavior: 'smooth' })} 
              onRoadmapClick={() => setView('roadmap')}
            />
            <SocialProof />
            <ProblemSolution />
            <Origins />
            <SpecialistSection onOpenForm={() => document.getElementById('partnership-form')?.scrollIntoView({ behavior: 'smooth' })} />
            <Team onSeeAll={() => setView('team')} />
            <FooterForm />
          </>
        ) : view === 'roadmap' ? (
          <Roadmap onBack={() => setView('home')} />
        ) : (
          <TeamPage onBack={() => setView('home')} />
        )}
      </main>

      <footer className="bg-slate-900 text-white py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => setView('home')}>
                <Logo className="h-12" variant="light" />
              </div>
              <p className="text-slate-400 max-w-sm leading-relaxed">
                Bridging the gap between serious medicine and clinical expertise through the power of play.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-slate-200">Product</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><button onClick={() => setView('home')} className="hover:text-white">Skinder App</button></li>
                <li><button onClick={() => setView('roadmap')} className="hover:text-white">Roadmap</button></li>
                <li><a href="https://immunowars.com" target="_blank" rel="noopener noreferrer" className="hover:text-white">ImmunoWars Board Game</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-slate-200">Company</h4>
              <ul className="space-y-4 text-slate-400 text-sm">
                <li><button onClick={() => setView('team')} className="hover:text-white">About Us & Team</button></li>
                <li><a href="#" className="hover:text-white">Careers</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-slate-500 font-medium">© 2026 Gamifactive B.V. • Created for Medical Excellence</p>
            <div className="flex gap-6 text-xs text-slate-500 font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-white">Privacy</a>
              <a href="#" className="hover:text-white">Terms</a>
              <a href="#" className="hover:text-white">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
