
import React from 'react';

export const SocialProof: React.FC = () => {
  return (
    <div className="w-full py-16 border-y border-slate-100 bg-white">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
        <p className="text-slate-400 text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap text-center md:text-left">
          Piloted at leading clinical centers:
        </p>
        <div className="flex flex-wrap justify-center items-center gap-12 lg:gap-20 transition-all duration-700">
          
          {/* Amsterdam UMC Logo - Updated with specific URL */}
          <div className="flex items-center h-12 lg:h-14 hover:scale-105 transition-transform">
            <img 
              src="https://usercontent.one/wp/www.amsterdam-orthopedie.nl/wp-content/uploads/2021/02/cropped-cf81ffe9-ba2c-4d33-bf92-18b979aec80a_Amsterdam-UMC_UK_Logo.png?media=1768400100" 
              alt="Amsterdam UMC" 
              className="h-full w-auto object-contain"
            />
          </div>

          {/* LUMC Logo - Updated with specific URL */}
          <div className="flex items-center h-14 lg:h-16 hover:scale-105 transition-transform">
            <img 
              src="https://bridgingspaces.nl/wp-content/uploads/2019/02/LUMC-logo-1.png" 
              alt="LUMC" 
              className="h-full w-auto object-contain"
            />
          </div>
          
        </div>
      </div>
    </div>
  );
};
