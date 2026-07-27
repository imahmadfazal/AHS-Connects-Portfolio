import React from 'react';
import FooterLinks from './FooterLinks';
import FooterCopyright from './FooterCopyright';
import NavLogo from '../Navbar/NavLogo';

export const FooterContainer = () => {
  return (
    <footer className="bg-white/80 py-16 border-t border-slate-200/80 relative z-10 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row justify-between gap-12">
          {/* Brand block */}
          <div className="max-w-xs space-y-4">
            <NavLogo />
            <p className="text-xs text-slate-500 leading-relaxed font-semibold">
              The dual-pillar operations and IT partner built to scale real estate brokerages and build custom AI-driven business software.
            </p>
          </div>

          {/* Links block */}
          <div className="flex-1 lg:max-w-2xl">
            <FooterLinks />
          </div>
        </div>

        {/* Copyright & policies */}
        <FooterCopyright />
      </div>
    </footer>
  );
};

export default FooterContainer;
