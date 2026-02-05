
import React from 'react';

interface LogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

/**
 * Clean, high-fidelity typographic logo for Gamifactive.
 * Highlights 'FACT' to emphasize the scientific foundation of the platform.
 */
export const Logo: React.FC<LogoProps> = ({ className = "", variant = 'dark' }) => {
  const primaryColor = variant === 'dark' ? 'text-slate-900' : 'text-white';
  const accentColor = 'text-blue-600';
  const subLabelColor = variant === 'dark' ? 'text-slate-400' : 'text-slate-300';

  return (
    <div className={`flex flex-col items-start leading-none select-none ${className}`}>
      <div className={`text-xl md:text-2xl font-black tracking-tighter uppercase ${primaryColor}`}>
        GAMI<span className={accentColor}>FACT</span>IVE
      </div>
      <div className={`text-[0.45rem] md:text-[0.55rem] font-bold tracking-[0.4em] uppercase mt-1 ${subLabelColor}`}>
        Serious Play
      </div>
    </div>
  );
};
