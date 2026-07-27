import React from 'react';

export const CaseStudiesHeader = () => {
  return (
    <div className="text-left max-w-3xl mb-16">
      <span className="case-badge inline-block text-xs font-extrabold uppercase tracking-widest text-slate-800 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200 opacity-0">
        Success Stories & Case Studies
      </span>
      <h2 className="case-title text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-6 opacity-0">
        Delivering Measurable Impact Across Both Pillars
      </h2>
      <p className="case-desc text-base sm:text-lg text-slate-600 opacity-0">
        Read how our team streamlined real estate desk workloads and engineered AI integrations that optimized operational efficiency for businesses.
      </p>
    </div>
  );
};

export default CaseStudiesHeader;
