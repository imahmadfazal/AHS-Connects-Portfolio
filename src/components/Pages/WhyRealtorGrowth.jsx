import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const WhyRealtorGrowth = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal header details on scroll
      gsap.fromTo(
        '.realtor-reveal-header',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.realtor-section',
            start: 'top 80%'
          }
        }
      );

      // Stagger list items revealing
      gsap.fromTo(
        '.realtor-reveal-item',
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.realtor-list-container',
            start: 'top 80%'
          }
        }
      );
    });
    return () => ctx.revert();
  }, []);

  const features = [
    {
      title: 'Office-based, not freelancers',
      description: 'Every assistant works from our supervised office floor — enterprise internet, backup power, and QA on every call. Nobody disappears mid-campaign.'
    },
    {
      title: 'Compliant by default',
      description: 'TCPA and DNC rules built into every dial, with recordings on file.'
    },
    {
      title: 'Plugs into your CRM',
      description: 'Follow Up Boss, kvCORE, Sierra, or your own stack — appointments sync automatically.'
    },
    {
      title: 'Live reporting & call recordings',
      description: 'See every dial, connect, and booking in a real-time dashboard.'
    },
    {
      title: 'Founder-trained, month-to-month',
      description: 'Every assistant is trained on the founders’ own scripts and 16 combined years of sales experience — and there are no long lock-in contracts.'
    }
  ];

  return (
    <section className="realtor-section py-24 bg-white/60 border-t border-slate-200/50 backdrop-blur-md">
      <div className="w-[90%] mx-auto max-w-7xl flex flex-col lg:flex-row items-start justify-between gap-12">
        
        {/* Left Column: Static Content Header (40% width) */}
        <div className="realtor-reveal-header opacity-0 w-full lg:w-[40%] text-left space-y-4 lg:sticky lg:top-32">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 rounded-full border border-blue-100">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
            WHY REALTOR GROWTH
          </span>
          
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-none">
            Built for how agents actually sell.
          </h2>
        </div>

        {/* Right Column: Stacked checklist list items (55% width) */}
        <div className="realtor-list-container w-full lg:w-[55%] flex flex-col divide-y divide-slate-100">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="realtor-reveal-item opacity-0 flex items-start gap-5 py-6 first:pt-0 last:pb-0"
            >
              {/* Clean glowing light checklist circle */}
              <div className="w-10 h-10 rounded-full bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0 shadow-xs">
                <Check className="w-5 h-5 stroke-[3]" />
              </div>

              {/* Text details */}
              <div className="text-left">
                <h4 className="text-lg sm:text-xl font-extrabold text-slate-900 mb-1">
                  {feature.title}
                </h4>
                <p className="text-sm sm:text-base text-slate-500 font-semibold leading-relaxed">
                  {feature.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyRealtorGrowth;
