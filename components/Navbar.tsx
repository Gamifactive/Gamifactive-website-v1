
import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

interface NavbarProps {
  onCtaClick: () => void;
  onLogoClick: () => void;
  onRoadmapClick: () => void;
  onTeamClick: () => void;
  currentView: 'home' | 'roadmap' | 'team';
}

export const Navbar: React.FC<NavbarProps> = ({ onCtaClick, onLogoClick, onRoadmapClick, onTeamClick, currentView }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'py-3 glass shadow-sm' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <button onClick={onLogoClick} className="focus:outline-none hover:opacity-80 transition-opacity">
          <Logo className="h-10" />
        </button>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <button 
            onClick={onLogoClick} 
            className={`${currentView === 'home' ? 'text-blue-900 font-bold' : 'hover:text-blue-900'} transition-colors`}
          >
            Home
          </button>
          <button 
            onClick={onRoadmapClick}
            className={`${currentView === 'roadmap' ? 'text-blue-900 font-bold' : 'hover:text-blue-900'} transition-colors`}
          >
            Roadmap
          </button>
          <button 
            onClick={onTeamClick}
            className={`${currentView === 'team' ? 'text-blue-900 font-bold' : 'hover:text-blue-900'} transition-colors`}
          >
            Team
          </button>
          <button 
            onClick={onCtaClick}
            className="bg-blue-900 text-white px-5 py-2.5 rounded-full hover:bg-blue-800 transition-all shadow-md active:scale-95"
          >
            Partner with us
          </button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <svg className="w-6 h-6 text-blue-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
      </div>
    </nav>
  );
};
