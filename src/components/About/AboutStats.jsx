import React from 'react';
import { ShieldCheck, Sparkles, Building2, Flame } from 'lucide-react';

export const AboutStats = () => {
  const highlightItems = [
    {
      icon: Building2,
      title: 'Real Estate Expertise',
      desc: 'Years of refining scripts, CRM workflows, and cold calling desks.',
      color: 'blue'
    },
    {
      icon: Sparkles,
      title: 'AI Native Developers',
      desc: 'Expert developers building custom models, RAG vector setups, and LLMs.',
      color: 'indigo'
    },
    {
      icon: ShieldCheck,
      title: 'Enterprise Security',
      desc: 'Highly secure data handling standards protecting customer leads and IP.',
      color: 'emerald'
    }
  ];

  return (
    <div className="space-y-6 lg:pl-8 lg:border-l border-slate-200">
      <h3 className="text-xl font-extrabold text-slate-900 tracking-tight mb-4">
        Why Leading Brands Partner with AHS Connects
      </h3>
      
      <div className="space-y-5">
        {highlightItems.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex gap-4 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md transition-shadow">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                item.color === 'blue' ? 'bg-blue-50 text-blue-600' : 
                item.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 
                'bg-emerald-50 text-emerald-600'
              }`}>
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 mb-1">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AboutStats;
