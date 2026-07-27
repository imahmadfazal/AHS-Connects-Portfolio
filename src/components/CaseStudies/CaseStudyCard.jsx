import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const CaseStudyCard = ({ title, category, metric, metricLabel, description, points, tags, pillar }) => {
  const isPillarOne = pillar === 1;

  return (
    <div className={`h-full flex flex-col justify-between p-8 rounded-[32px] bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 relative overflow-hidden group hover:border-${isPillarOne ? 'blue-400' : 'indigo-400'}`}>
      <div>
        {/* Pillar indicator tag */}
        <span className={`text-[10px] font-black uppercase tracking-widest px-3.5 py-1.5 rounded-full border inline-block mb-6 transition-all duration-300 ${
          isPillarOne 
            ? 'bg-blue-50/50 text-blue-600 border-blue-150' 
            : 'bg-indigo-50/50 text-indigo-600 border-indigo-150'
        }`}>
          {category}
        </span>

        {/* Prominent Colorful Gradient Metric Display */}
        <div className="mb-6">
          <div className={`text-4xl sm:text-5xl font-black tracking-tight bg-gradient-to-r bg-clip-text text-transparent ${
            isPillarOne ? 'from-blue-600 to-cyan-500' : 'from-indigo-600 to-purple-500'
          }`}>
            {metric}
          </div>
          <div className="text-xs font-semibold text-slate-500 mt-1.5 uppercase tracking-wide">
            {metricLabel}
          </div>
        </div>

        {/* Title & Description */}
        <h3 className={`text-lg sm:text-xl font-bold text-slate-900 mb-3 transition-colors duration-250 group-hover:${isPillarOne ? 'text-blue-600' : 'text-indigo-600'}`}>
          {title}
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mb-6 leading-relaxed">
          {description}
        </p>

        {/* Highlights List */}
        <div className="space-y-3 mb-6 border-t border-slate-100 pt-5">
          {points.map((pt, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 font-medium">
              <span className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${isPillarOne ? 'bg-blue-500' : 'bg-indigo-500'}`} />
              <span>{pt}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Tech Tags & CTA Link */}
      <div>
        <div className="flex flex-wrap gap-1.5 mb-6">
          {tags.map((tag, idx) => (
            <span key={idx} className="text-[10px] font-bold bg-slate-50 text-slate-700 px-2.5 py-1 rounded-md border border-slate-100">
              {tag}
            </span>
          ))}
        </div>

        <a
          href="#contact"
          className={`inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider transition-colors duration-250 ${
            isPillarOne ? 'text-blue-600 hover:text-blue-750' : 'text-indigo-600 hover:text-indigo-750'
          }`}
        >
          <span>Get Details</span>
          <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
};

export default CaseStudyCard;
