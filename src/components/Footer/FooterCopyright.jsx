import React from 'react';

export const FooterCopyright = () => {
  return (
    <div className="pt-8 mt-12 border-t border-slate-200/80 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
      <p className="text-xs font-semibold text-slate-500">
        © {new Date().getFullYear()} AHS Connects. All rights reserved. Empowering operations, engineering next-gen IT.
      </p>
      
      <div className="flex gap-4">
        <a href="#privacy" className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors">
          Privacy Policy
        </a>
        <span className="text-slate-300">|</span>
        <a href="#terms" className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors">
          Terms of Service
        </a>
      </div>
    </div>
  );
};

export default FooterCopyright;
