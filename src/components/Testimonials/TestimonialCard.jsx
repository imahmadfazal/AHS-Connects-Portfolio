import React from 'react';
import { Quote, Play } from 'lucide-react';

export const TestimonialCard = ({
  type = 'text', // 'text' or 'cover'
  name,
  role,
  company,
  image, // avatar for text card, or full background for cover card
  quote,
  title, // for cover card
  logoText // for cover card
}) => {
  if (type === 'cover') {
    return (
      <div 
        className="group relative w-full h-[450px] rounded-[40px] overflow-hidden flex flex-col justify-between p-8 border border-slate-200/50 shadow-lg cursor-pointer bg-slate-950"
      >
        {/* Grayscale Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={image} 
            alt={title} 
            className="w-full h-full object-cover grayscale brightness-95 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700 ease-out opacity-80"
          />
          {/* Subtle gradient overlay to read text easily */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/20 z-10" />
        </div>

        {/* Top Play Button */}
        <div className="relative z-20">
          <div className="w-12 h-12 rounded-full bg-white/35 backdrop-blur-md flex items-center justify-center text-white border border-white/40 group-hover:scale-110 group-hover:bg-white group-hover:text-slate-900 transition-all duration-300">
            <Play className="w-5 h-5 fill-current ml-0.5" />
          </div>
        </div>

        {/* Bottom Logo & Title */}
        <div className="relative z-20 space-y-3 text-left">
          {logoText && (
            <span className="text-xs font-black uppercase tracking-wider text-slate-300">
              {logoText}
            </span>
          )}
          <h4 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
            {title}
          </h4>
        </div>
      </div>
    );
  }

  // Standard Testimonial Card
  return (
    <div className="relative p-8 rounded-[40px] bg-[#F4F4F6] border border-slate-200/40 shadow-md hover:shadow-lg transition-all duration-300 flex flex-col justify-between text-left min-h-[300px]">
      
      {/* Top row: Profile & Quote Icon */}
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full border-2 border-white overflow-hidden bg-slate-200 shadow-md">
            {image ? (
              <img src={image} alt={name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-bold text-slate-600 bg-slate-100">
                {name.charAt(0)}
              </div>
            )}
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-base">{name}</h4>
            <p className="text-xs font-semibold text-slate-500">{role}, {company}</p>
          </div>
        </div>

        <Quote className="w-9 h-9 text-slate-300/60 stroke-[1.5]" />
      </div>

      {/* Quote content */}
      <p className="text-sm sm:text-base font-semibold text-slate-700 leading-relaxed italic">
        "{quote}"
      </p>

    </div>
  );
};

export default TestimonialCard;
