import React from 'react';
import { 
  Compass,
  Headphones,
  PhoneCall,
  Magnet,
  Database,
  Terminal,
  Layers,
  Sparkles,
  Bot,
  CheckCircle2,
  ArrowUpRight
} from 'lucide-react';

export const HeroPillars = () => {
  const pillar1Features = [
    { name: 'Virtual Assistants', icon: Headphones },
    { name: 'Cold Calling Operations', icon: PhoneCall },
    { name: 'Lead Generation & Nurturing', icon: Magnet },
    { name: 'CRM & Admin Tools', icon: Database },
  ];

  const pillar2Features = [
    { name: 'Custom Software Development', icon: Terminal },
    { name: 'Business Web Applications', icon: Layers },
    { name: 'Complex AI Tool Engineering', icon: Sparkles },
    { name: 'Website AI Integrations', icon: Bot },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto text-left mb-14">
      {/* Pillar 1: Real Estate Facilities */}
      <div className="group relative p-6 sm:p-8 rounded-3xl bg-white/90 border border-slate-200/90 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-slate-900/5 hover:border-slate-350 transition-all duration-300 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-slate-500">Pillar 01</span>
              <h3 className="text-xl font-bold text-slate-900">Real Estate Facilities</h3>
            </div>
          </div>
          <a href="#real-estate" className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-900 group-hover:text-white transition-all">
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>

        <p className="text-sm text-slate-600 mb-6">
          Dedicated operational powerhouse driving lead generation, appointment setting, and CRM administration for top-producing agents.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {pillar1Features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700">
                <Icon className="w-4 h-4 text-slate-800 shrink-0" />
                <span className="truncate">{feat.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pillar 2: IT & AI Engineering */}
      <div className="group relative p-6 sm:p-8 rounded-3xl bg-white/90 border border-slate-200/90 shadow-xl shadow-slate-200/40 hover:shadow-2xl hover:shadow-slate-900/5 hover:border-slate-350 transition-all duration-300 backdrop-blur-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-150 flex items-center justify-center text-slate-900 group-hover:scale-110 transition-transform">
              <Terminal className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xs font-bold tracking-wider uppercase text-slate-500">Pillar 02</span>
              <h3 className="text-xl font-bold text-slate-900">IT & AI Engineering</h3>
            </div>
          </div>
          <a href="#it-ai" className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 group-hover:bg-slate-900 group-hover:text-white transition-all">
            <ArrowUpRight className="w-5 h-5" />
          </a>
        </div>

        <p className="text-sm text-slate-600 mb-6">
          Transforming business pain points into automated software solutions, web applications, and state-of-the-art AI toolkits.
        </p>

        <div className="grid grid-cols-2 gap-3">
          {pillar2Features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <div key={idx} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100 text-xs font-medium text-slate-700">
                <Icon className="w-4 h-4 text-slate-800 shrink-0" />
                <span className="truncate">{feat.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HeroPillars;
