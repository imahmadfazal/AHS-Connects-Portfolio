import React from 'react';
import { ArrowRight, Headphones } from 'lucide-react';

export const NavActions = () => {
  return (
    <div className="flex items-center gap-3">
      <a
        href="#contact"
        className="hidden sm:flex items-center gap-2 px-4 py-2 text-sm font-semibold text-slate-700 hover:text-slate-900 transition-colors group"
      >
        <Headphones className="w-4 h-4 text-emerald-500 group-hover:rotate-12 transition-transform duration-300" />
        <span>Virtual Assistant Desk</span>
      </a>

      <a
        href="#get-started"
        className="group relative inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-md shadow-slate-900/10 hover:shadow-slate-900/20 active:scale-95 transition-all duration-200"
      >
        <span>Schedule Strategy Call</span>
        <ArrowRight className="w-4 h-4 text-indigo-300 group-hover:translate-x-1 transition-transform" />
      </a>
    </div>
  );
};

export default NavActions;
