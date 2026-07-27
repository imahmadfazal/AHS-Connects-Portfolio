import React from 'react';
import { Star, Check } from 'lucide-react';

export const PricingCard = ({
  title,
  description,
  price,
  features,
  buttonText,
  isPopular = false,
  checklistTitle = ""
}) => {
  return (
    <div className={`relative p-8 sm:p-10 rounded-[38px] flex flex-col justify-between text-left transition-all duration-300 min-h-[500px] w-full ${
      isPopular 
        ? 'bg-white shadow-[0_20px_50px_rgba(0,0,0,0.08)] border-2 border-blue-500 scale-102 z-10' 
        : 'bg-transparent border border-slate-200/50 hover:bg-white/40'
    }`}>
      {/* Top Section */}
      <div>
        <div className="flex justify-between items-start mb-6">
          {/* Custom Styled Icons */}
          {isPopular ? (
            /* Growth Card Colorful Pastel Blur Icon */
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-300 via-indigo-300 to-blue-200 relative flex items-center justify-center overflow-hidden border border-white/50 shadow-inner">
              <div className="absolute inset-0 bg-white/20 backdrop-blur-xs" />
              <div className="w-6 h-6 rounded-full bg-white/60 blur-[3px]" />
            </div>
          ) : (
            /* Starter Card Dark Monochromatic Icon */
            <div className="w-14 h-14 rounded-2xl bg-slate-800 relative flex items-center justify-center shadow-md">
              <div className="w-4 h-4 rounded-full border-2 border-white/80" />
            </div>
          )}

          {/* "Most Popular" Badge */}
          {isPopular && (
            <span className="flex items-center gap-1 text-[9px] uppercase tracking-widest font-black px-3 py-1.5 rounded-full border border-blue-100 bg-blue-50 text-blue-600 shadow-xs">
              <Star className="w-3 h-3 fill-current" />
              Most Popular
            </span>
          )}
        </div>

        {/* Card Title Badge inside rounded box */}
        <div className="mb-4">
          <span className={`inline-block px-2.5 py-0.5 rounded text-[10px] font-black tracking-widest uppercase ${
            isPopular 
              ? 'bg-blue-100 text-blue-700' 
              : 'bg-slate-200/60 text-slate-500'
          }`}>
            {title}
          </span>
        </div>

        {/* Pricing details with /mo suffix */}
        <div className="mb-6 pb-6 border-b border-slate-200/60 flex items-baseline">
          <span className="text-4xl sm:text-5xl font-black text-slate-900">
            ${price}
          </span>
          <span className="text-sm font-bold text-slate-400 ml-1.5">
            /mo
          </span>
        </div>

        {/* Card Description */}
        <p className="text-xs sm:text-sm text-slate-400 font-semibold mb-6 leading-relaxed">
          {description}
        </p>

        {/* Features list */}
        <div className="space-y-4 mb-8">
          {checklistTitle && (
            <span className="text-xs font-black uppercase tracking-wider text-slate-800 block">
              {checklistTitle}
            </span>
          )}
          <div className="space-y-3.5">
            {features.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-slate-600 font-medium">
                {/* Custom Check Icon SVG */}
                <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0 mt-0.5">
                  <Check className="w-3 h-3 stroke-[3]" />
                </div>
                <span className="text-xs sm:text-sm font-semibold text-slate-600 text-left">{feat}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action CTA Button */}
      <a
        href="#contact"
        className={`w-full block py-4 text-xs font-extrabold uppercase tracking-widest rounded-2xl text-center shadow-lg transition-all duration-200 ${
          isPopular 
            ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/10 hover:-translate-y-0.5 active:translate-y-0' 
            : 'bg-slate-950 hover:bg-slate-900 text-white hover:-translate-y-0.5 active:translate-y-0'
        }`}
      >
        {buttonText}
      </a>
    </div>
  );
};

export default PricingCard;
