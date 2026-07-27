import React from 'react';
import { ArrowRight, Headphones, Terminal, Atom } from 'lucide-react';

export const HeroCTA = () => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
      <a
        href="#real-estate"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-full shadow-xl shadow-slate-900/20 hover:shadow-slate-900/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
      >
        <Headphones className="w-5 h-5 text-emerald-400 group-hover:rotate-12 transition-transform" />
        <span>Real Estate Solutions</span>
        <ArrowRight className="w-5 h-5 text-slate-400 group-hover:translate-x-1.5 transition-transform" />
      </a>

      <a
        href="#it-ai"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 text-base font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 rounded-full shadow-md shadow-slate-200/50 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 group"
      >
        <Terminal className="w-5 h-5 text-indigo-600 group-hover:scale-110 transition-transform" />
        <span>Build IT & AI Software</span>
        <Atom className="w-4 h-4 text-amber-500 group-hover:rotate-45 transition-transform" />
      </a>
    </div>
  );
};

export default HeroCTA;
