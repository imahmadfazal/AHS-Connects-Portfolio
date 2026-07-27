import React, { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Settings, CheckCircle2, Phone, Rocket } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const WorkflowTimeline = () => {
  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Draw the vertical line on scroll (Solid Black Line)
      gsap.fromTo(
        '.timeline-draw-line',
        { height: '0%' },
        {
          height: '100%',
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 35%',
            end: 'bottom 65%',
            scrub: true
          }
        }
      );

      // 2. Animate step rows staggering in with back ease on scroll entry
      gsap.fromTo(
        '.timeline-reveal',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.timeline-container',
            start: 'top 85%',
            toggleActions: 'play none none none'
          }
        }
      );

      // 3. Snappy focus-storyteller highlighting as scroll REACHES the step center
      gsap.utils.toArray('.timeline-row').forEach((row) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => {
            // Snappy Node Pop
            gsap.to(row.querySelector('.timeline-node'), { scale: 1.3, borderColor: '#0f172a', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-node-core'), { scale: 1.25, backgroundColor: '#0f172a', boxShadow: '0 0 10px rgba(15, 23, 42, 0.4)', duration: 0.15 });
            
            // Snappy Box/Card Pop & Border glow
            gsap.to(row.querySelector('.timeline-card'), { 
              scale: 1.06, 
              borderColor: '#0f172a', 
              backgroundColor: '#ffffff', 
              boxShadow: '0 15px 35px -12px rgba(0, 0, 0, 0.18)', 
              duration: 0.22,
              ease: 'back.out(1.8)'
            });

            // Snappy Step Tag pill highlight
            gsap.to(row.querySelector('.timeline-step-tag'), {
              scale: 1.08,
              backgroundColor: '#0f172a',
              color: '#ffffff',
              borderColor: '#0f172a',
              duration: 0.15,
              ease: 'power2.out'
            });

            // Snappy Text column focus
            gsap.to(row.querySelector('.timeline-details'), { opacity: 1, scale: 1.01, duration: 0.15 });
            
            // Fast micro-animations on custom icons
            const gear = row.querySelector('.timeline-icon-gear');
            const phone = row.querySelector('.timeline-icon-phone');
            const check = row.querySelector('.timeline-icon-check');
            const rocket = row.querySelector('.timeline-icon-rocket');
            
            if (gear) gsap.to(gear, { rotation: 360, scale: 1.15, duration: 0.4, ease: 'power2.out' });
            if (phone) {
              gsap.timeline()
                .to(phone, { rotation: -12, scale: 1.1, duration: 0.08 })
                .to(phone, { rotation: 12, duration: 0.08, repeat: 3, yoyo: true })
                .to(phone, { rotation: 0, scale: 1, duration: 0.08 });
            }
            if (check) gsap.to(check, { scale: 1.2, duration: 0.2, ease: 'back.out(2)' });
            if (rocket) {
              gsap.timeline()
                .to(rocket, { y: -6, x: 6, scale: 1.1, duration: 0.12 })
                .to(rocket, { y: -4, x: 4, duration: 0.08, repeat: 2, yoyo: true })
                .to(rocket, { y: 0, x: 0, scale: 1, duration: 0.1 });
            }
          },
          onLeave: () => {
            gsap.to(row.querySelector('.timeline-node'), { scale: 1, borderColor: '#cbd5e1', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-node-core'), { scale: 1, backgroundColor: '#94a3b8', boxShadow: 'none', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-card'), { scale: 1, borderColor: '#e2e8f0', backgroundColor: '#f8fafc', boxShadow: 'none', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-step-tag'), { scale: 1, backgroundColor: '#f1f5f9', color: '#94a3b8', borderColor: '#e2e8f0', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-details'), { opacity: 0.4, scale: 1, duration: 0.15 });
            
            // Reset icons quickly
            const gear = row.querySelector('.timeline-icon-gear');
            const check = row.querySelector('.timeline-icon-check');
            if (gear) gsap.to(gear, { scale: 1, duration: 0.15 });
            if (check) gsap.to(check, { scale: 1, duration: 0.15 });
          },
          onEnterBack: () => {
            gsap.to(row.querySelector('.timeline-node'), { scale: 1.3, borderColor: '#0f172a', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-node-core'), { scale: 1.25, backgroundColor: '#0f172a', boxShadow: '0 0 10px rgba(15, 23, 42, 0.4)', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-card'), { scale: 1.06, borderColor: '#0f172a', backgroundColor: '#ffffff', boxShadow: '0 15px 35px -12px rgba(0, 0, 0, 0.18)', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-step-tag'), { scale: 1.08, backgroundColor: '#0f172a', color: '#ffffff', borderColor: '#0f172a', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-details'), { opacity: 1, scale: 1.01, duration: 0.15 });
          },
          onLeaveBack: () => {
            gsap.to(row.querySelector('.timeline-node'), { scale: 1, borderColor: '#cbd5e1', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-node-core'), { scale: 1, backgroundColor: '#94a3b8', boxShadow: 'none', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-card'), { scale: 1, borderColor: '#e2e8f0', backgroundColor: '#f8fafc', boxShadow: 'none', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-step-tag'), { scale: 1, backgroundColor: '#f1f5f9', color: '#94a3b8', borderColor: '#e2e8f0', duration: 0.15 });
            gsap.to(row.querySelector('.timeline-details'), { opacity: 0.4, scale: 1, duration: 0.15 });
          }
        });
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="py-24 bg-white relative z-10 border-t border-slate-200/50">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center timeline-container">
        
        {/* Section Header */}
        <div className="flex flex-col items-center mb-24 space-y-4">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 rounded-full border border-slate-200">
            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
            004 • PROCESS
          </span>
          <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight">
            How We Work
          </h2>
          <p className="max-w-2xl text-sm sm:text-base text-slate-500 font-semibold leading-relaxed">
            A proven process designed to transform complex workflows into scalable AI-powered systems — efficiently and strategically.
          </p>
        </div>

        {/* Timeline Path Structure */}
        <div className="relative">
          
          {/* Vertical Base Line */}
          <div className="absolute left-1/2 top-10 bottom-10 w-[2px] bg-slate-200/80 -translate-x-1/2 hidden md:block">
            {/* Scroll-animated drawing overlay line (Solid Black Overlay) */}
            <div className="absolute top-0 left-0 w-full bg-slate-950 origin-top will-change-transform timeline-draw-line" />
          </div>

          {/* ================= STEP 01 ================= */}
          <div className="timeline-row flex flex-col md:flex-row items-center justify-between gap-8 mb-20 relative">
            {/* Visual Box (Left) */}
            <div className="w-full md:w-[45%] flex justify-center md:justify-end items-center gap-4 timeline-reveal opacity-0">
              {/* Settings Icon Card */}
              <div className="timeline-card w-48 h-28 rounded-[28px] bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs relative shrink-0 transition-all duration-300">
                <Settings className="timeline-icon-gear w-8 h-8 text-slate-700 transition-transform duration-200" />
              </div>
              <span className="timeline-step-tag text-xs font-black text-slate-400 bg-slate-100 rounded-full px-3 py-1.5 border border-slate-200 shrink-0 transition-all duration-300">
                STEP 01
              </span>
            </div>

            {/* Central Node Circle */}
            <div className="timeline-node w-6 h-6 rounded-full bg-white border border-slate-355 z-20 flex items-center justify-center shrink-0 hidden md:flex transition-all duration-300">
              <div className="timeline-node-core w-2.5 h-2.5 rounded-full bg-slate-400 transition-all duration-300" />
            </div>

            {/* Text Details (Right) */}
            <div className="timeline-details opacity-40 w-full md:w-[45%] text-center md:text-left timeline-reveal transition-all duration-300 origin-left">
              <h4 className="text-2xl font-black text-slate-900 mb-2">
                Onboard
              </h4>
              <p className="text-sm sm:text-base text-slate-500 font-semibold leading-relaxed">
                We learn your market, scripts, offers, and CRM in a one-week ramp.
              </p>
            </div>
          </div>

          {/* ================= STEP 02 ================= */}
          <div className="timeline-row flex flex-col md:flex-row-reverse items-center justify-between gap-8 mb-20 relative">
            {/* Visual Box (Right) */}
            <div className="w-full md:w-[45%] flex justify-center md:justify-start items-center gap-4 timeline-reveal opacity-0">
              <span className="timeline-step-tag text-xs font-black text-slate-400 bg-slate-100 rounded-full px-3 py-1.5 border border-slate-200 shrink-0 transition-all duration-300">
                STEP 02
              </span>
              {/* Phone Icon Card */}
              <div className="timeline-card w-48 h-28 rounded-[28px] bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs relative shrink-0 transition-all duration-300">
                <Phone className="timeline-icon-phone w-8 h-8 text-slate-700 transition-transform duration-200" />
              </div>
            </div>

            {/* Central Node Circle */}
            <div className="timeline-node w-6 h-6 rounded-full bg-white border border-slate-355 z-20 flex items-center justify-center shrink-0 hidden md:flex transition-all duration-300">
              <div className="timeline-node-core w-2.5 h-2.5 rounded-full bg-slate-400 transition-all duration-300" />
            </div>

            {/* Text Details (Left) */}
            <div className="timeline-details opacity-40 w-full md:w-[45%] text-center md:text-right timeline-reveal transition-all duration-300 origin-right">
              <h4 className="text-2xl font-black text-slate-900 mb-2">
                We call
              </h4>
              <p className="text-sm sm:text-base text-slate-500 font-semibold leading-relaxed">
                Your dedicated ISA team works your leads and lists every business day.
              </p>
            </div>
          </div>

          {/* ================= STEP 03 ================= */}
          <div className="timeline-row flex flex-col md:flex-row items-center justify-between gap-8 mb-20 relative">
            {/* Visual Box (Left) */}
            <div className="w-full md:w-[45%] flex justify-center md:justify-end items-center gap-4 timeline-reveal opacity-0">
              {/* CheckCircle Card */}
              <div className="timeline-card w-48 h-28 rounded-[28px] bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs relative shrink-0 transition-all duration-300">
                <CheckCircle2 className="timeline-icon-check w-8 h-8 text-slate-700 transition-transform duration-200" />
              </div>
              <span className="timeline-step-tag text-xs font-black text-slate-400 bg-slate-100 rounded-full px-3 py-1.5 border border-slate-200 shrink-0 transition-all duration-300">
                STEP 03
              </span>
            </div>

            {/* Central Node Circle */}
            <div className="timeline-node w-6 h-6 rounded-full bg-white border border-slate-355 z-20 flex items-center justify-center shrink-0 hidden md:flex transition-all duration-300">
              <div className="timeline-node-core w-2.5 h-2.5 rounded-full bg-slate-400 transition-all duration-300" />
            </div>

            {/* Text Details (Right) */}
            <div className="timeline-details opacity-40 w-full md:w-[45%] text-center md:text-left timeline-reveal transition-all duration-300 origin-left">
              <h4 className="text-2xl font-black text-slate-900 mb-2">
                We qualify
              </h4>
              <p className="text-sm sm:text-base text-slate-500 font-semibold leading-relaxed">
                Only motivated, vetted prospects get scheduled — no tire-kickers.
              </p>
            </div>
          </div>

          {/* ================= STEP 04 ================= */}
          <div className="timeline-row flex flex-col md:flex-row-reverse items-center justify-between gap-8 relative">
            {/* Visual Box (Right) */}
            <div className="w-full md:w-[45%] flex justify-center md:justify-start items-center gap-4 timeline-reveal opacity-0">
              <span className="timeline-step-tag text-xs font-black text-slate-400 bg-slate-100 rounded-full px-3 py-1.5 border border-slate-200 shrink-0 transition-all duration-300">
                STEP 04
              </span>
              {/* Rocket Icon Card */}
              <div className="timeline-card w-48 h-28 rounded-[28px] bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs relative shrink-0 transition-all duration-300">
                <Rocket className="timeline-icon-rocket w-8 h-8 text-slate-700 transition-transform duration-200" />
              </div>
            </div>

            {/* Central Node Circle */}
            <div className="timeline-node w-6 h-6 rounded-full bg-white border border-slate-355 z-20 flex items-center justify-center shrink-0 hidden md:flex transition-all duration-300">
              <div className="timeline-node-core w-2.5 h-2.5 rounded-full bg-slate-400 transition-all duration-300" />
            </div>

            {/* Text Details (Left) */}
            <div className="timeline-details opacity-40 w-full md:w-[45%] text-center md:text-right timeline-reveal transition-all duration-300 origin-right">
              <h4 className="text-2xl font-black text-slate-900 mb-2">
                You close
              </h4>
              <p className="text-sm sm:text-base text-slate-500 font-semibold leading-relaxed">
                Confirmed appointments land on your calendar. You do what you do best.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default WorkflowTimeline;
