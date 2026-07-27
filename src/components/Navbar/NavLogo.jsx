import React from 'react';
import { Orbit, Atom } from 'lucide-react';

export const NavLogo = () => {
  return (
    <a href="#" className="flex items-center gap-3 group cursor-pointer select-none">
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-slate-900 via-indigo-950 to-blue-900 text-white shadow-md shadow-indigo-950/20 group-hover:scale-105 group-hover:shadow-indigo-500/30 transition-all duration-300">
        <Orbit className="w-5 h-5 text-indigo-400 group-hover:rotate-45 transition-transform duration-500" />
        <Atom className="w-3.5 h-3.5 text-amber-400 absolute -top-1 -right-1 animate-spin-slow" />
      </div>
      <div className="flex flex-col">
        <div className="flex items-center gap-1">
          <span className="font-bold text-xl tracking-tight text-slate-900">
            AHS <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Connects</span>
          </span>
        </div>
        <span className="text-[10px] tracking-widest uppercase font-semibold text-slate-400 -mt-1">
          Real Estate Ops & IT AI
        </span>
      </div>
    </a>
  );
};

export default NavLogo;
