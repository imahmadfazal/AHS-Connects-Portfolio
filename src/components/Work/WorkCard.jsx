import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

export const WorkCard = ({
  logo: LogoComponent,
  logoText,
  title,
  description,
  image,
  stats
}) => {
  
  // GSAP animation triggers every time the slide changes (keyed by title)
  useEffect(() => {
    // 1. Smooth slide pop & slow rotate on visual image card
    gsap.fromTo(
      '.work-visual-box img',
      { scale: 0.85, opacity: 0, rotate: -2 },
      { scale: 1, opacity: 1, rotate: 0, duration: 0.8, ease: 'power3.out' }
    );

    // 2. Slow staggered reveal for text content
    gsap.fromTo(
      '.work-content-box-items > *',
      { y: 15, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12, ease: 'power2.out' }
    );

    // 3. Smooth scale pop on stats metric elements
    gsap.fromTo(
      '.work-stat-item',
      { scale: 0.75, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.4)', delay: 0.2 }
    );
  }, [title]);

  return (
    <div className="w-full bg-[#F4F4F6] rounded-[48px] p-6 sm:p-8 flex flex-col lg:flex-row gap-8 items-center border border-slate-200/50 shadow-lg">
      
      {/* Visual Block (Left Column) */}
      <div className="work-visual-box w-full lg:w-1/2 aspect-square max-w-[460px] rounded-[40px] bg-slate-950 flex items-center justify-center p-8 overflow-hidden relative shadow-inner shadow-black">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-contain transform hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content Block (Right Column) */}
      <div className="work-content-box w-full lg:w-1/2 flex flex-col justify-between self-stretch py-2 text-left">
        <div className="work-content-box-items space-y-6">
          {/* Partner Logo */}
          <div className="flex items-center gap-2">
            {LogoComponent && <LogoComponent className="w-6 h-6 text-slate-800" />}
            <span className="font-extrabold text-lg tracking-wider text-slate-800 uppercase">
              {logoText}
            </span>
          </div>

          {/* Project Title & Description */}
          <div className="space-y-3">
            <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {title}
            </h3>
            <p className="text-sm sm:text-base text-slate-500 font-medium leading-relaxed max-w-lg">
              {description}
            </p>
          </div>

          {/* Read More link */}
          <div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 text-sm font-bold text-slate-900 hover:text-indigo-600 transition-colors group"
            >
              <span>Read More</span>
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <ArrowRight className="w-4 h-4" />
              </div>
            </a>
          </div>
        </div>

        {/* Metrics/Stats Row */}
        <div className="grid grid-cols-3 gap-4 pt-8 border-t border-slate-300/50 mt-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="work-stat-item space-y-1">
              <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                {stat.value}
              </span>
              <p className="text-[11px] sm:text-xs font-bold text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default WorkCard;
