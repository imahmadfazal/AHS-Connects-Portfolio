import React from 'react';
import { Target, Eye, Sparkles } from 'lucide-react';

export const AboutContent = () => {
  return (
    <div className="space-y-8 lg:pr-8">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
          About AHS Connects
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4">
          Driving Real Estate Operations & Next-Gen Software Innovation
        </h2>
      </div>

      <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
        AHS Connects was founded on a simple principle: businesses grow faster when they pair top-tier human operations with cutting-edge software and artificial intelligence.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
            <Target className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 mb-2">Our Mission</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Provide real estate agencies with seamless outsourced operations while engineering robust, intelligent software to solve bottlenecks.
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-slate-50 border border-slate-100">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4">
            <Eye className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-900 mb-2">Our Vision</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            To be the premier global dual-pillar partner for growth-focused companies requiring unified operational services and AI implementation.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AboutContent;
