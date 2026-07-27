import React from 'react';

export const HeroStats = () => {
  const stats = [
    { label: 'Qualified Leads Generated', value: '250K+' },
    { label: 'Custom Software & AI Deployments', value: '120+' },
    { label: 'Agent Hours Saved Annually', value: '45,000+' },
    { label: 'Client Satisfaction Rate', value: '99.4%' },
  ];

  return (
    <div className="max-w-4xl mx-auto border-t border-slate-200/80 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      {stats.map((stat, idx) => (
        <div key={idx} className="flex flex-col items-center">
          <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            {stat.value}
          </span>
          <span className="text-xs sm:text-sm font-medium text-slate-500 mt-1">
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
};

export default HeroStats;
