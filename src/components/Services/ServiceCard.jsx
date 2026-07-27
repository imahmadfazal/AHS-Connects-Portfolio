import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const ServiceCard = ({ icon: Icon, title, description, features, pillar }) => {
  const isPillarOne = pillar === 1;

  return (
    <div className={`group p-7 sm:p-8 rounded-[32px] bg-white border border-slate-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)] hover:shadow-2xl hover:-translate-y-2 transition-all duration-350 ease-out flex flex-col justify-between hover:border-${isPillarOne ? 'blue-400' : 'indigo-400'}`}>
      <div>
        <div className="flex justify-between items-start mb-7">
          {/* Color-coded Icon Container with border and hover animation */}
          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-300 ease-out bg-slate-50 border-slate-150 text-slate-800 ${
            isPillarOne 
              ? 'group-hover:bg-blue-600 group-hover:border-blue-500 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(37,99,235,0.25)]' 
              : 'group-hover:bg-indigo-600 group-hover:border-indigo-500 group-hover:text-white group-hover:shadow-[0_0_15px_rgba(99,102,241,0.25)]'
          }`}>
            <Icon className="w-5.5 h-5.5 transition-transform duration-300 group-hover:scale-105" />
          </div>
          
          {/* Color-coded Pill Badge */}
          <span className={`text-[9px] uppercase tracking-widest font-extrabold px-3 py-1 rounded-full border transition-colors duration-300 ${
            isPillarOne 
              ? 'bg-blue-50/50 text-blue-600 border-blue-100 group-hover:border-blue-500/30' 
              : 'bg-indigo-50/50 text-indigo-600 border-indigo-100 group-hover:border-indigo-500/30'
          }`}>
            {isPillarOne ? 'Real Estate Facility' : 'IT & AI Studio'}
          </span>
        </div>

        {/* Title & Description */}
        <h3 className={`text-xl font-bold text-slate-900 transition-colors duration-300 mb-3 group-hover:text-${isPillarOne ? 'blue-600' : 'indigo-600'}`}>
          {title}
        </h3>
        <p className="text-xs sm:text-[13px] text-slate-500 leading-relaxed mb-6 font-medium tracking-wide">
          {description}
        </p>
      </div>

      {/* Bullet points & Detail Link */}
      <div>
        <div className="space-y-2.5 mb-7 border-t border-slate-100 pt-5">
          {features.map((feat, idx) => (
            <div key={idx} className="flex items-center gap-2.5 text-xs font-semibold text-slate-600">
              <span className={`w-1.5 h-1.5 rounded-full ${isPillarOne ? 'bg-blue-500' : 'bg-indigo-500'}`} />
              <span className="group-hover:text-slate-900 transition-colors duration-200">{feat}</span>
            </div>
          ))}
        </div>

        <a
          href="#contact"
          className={`inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider transition-colors duration-200 ${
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

export default ServiceCard;
