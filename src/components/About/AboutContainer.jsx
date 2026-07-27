import React from 'react';
import AboutContent from './AboutContent';
import AboutStats from './AboutStats';

export const AboutContainer = () => {
  return (
    <section id="about" className="py-24 bg-slate-50/50 relative z-10 border-t border-slate-200/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AboutContent />
          <AboutStats />
        </div>
      </div>
    </section>
  );
};

export default AboutContainer;
