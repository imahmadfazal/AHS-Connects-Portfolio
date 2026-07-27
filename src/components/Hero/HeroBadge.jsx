import React from 'react';
import { Atom, Compass, Terminal } from 'lucide-react';

export const HeroBadge = () => {
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/5 border border-slate-900/10 backdrop-blur-md shadow-xs mb-6 hover:bg-slate-900/10 transition-colors cursor-pointer group">
      <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
      <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide uppercase text-slate-800">
        <Compass className="w-3.5 h-3.5 text-blue-600 group-hover:rotate-12 transition-transform duration-300" />
        <span>Real Estate Ops</span>
        <span className="text-slate-400 font-normal">|</span>
        <Terminal className="w-3.5 h-3.5 text-indigo-600" />
        <span>IT & AI Engineering</span>
      </span>
      <Atom className="w-3.5 h-3.5 text-amber-500 group-hover:rotate-45 transition-transform duration-500" />
    </div>
  );
};

export default HeroBadge;
