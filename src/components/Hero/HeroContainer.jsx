import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HeroBadge from './HeroBadge';
import HeroHeading from './HeroHeading';
import HeroSubheading from './HeroSubheading';
import HeroCTA from './HeroCTA';
import HeroPillars from './HeroPillars';
import HeroStats from './HeroStats';

export const HeroContainer = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        '.hero-badge',
        { y: -20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, delay: 0.2 }
      )
        .fromTo(
          '.hero-heading',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 1 },
          '-=0.5'
        )
        .fromTo(
          '.hero-subheading',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.6'
        )
        .fromTo(
          '.hero-cta',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(
          '.hero-pillars',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9 },
          '-=0.5'
        )
        .fromTo(
          '.hero-stats',
          { opacity: 0 },
          { opacity: 1, duration: 0.8 },
          '-=0.4'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen pt-32 pb-20 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center text-center bg-gradient-to-b from-slate-50/90 via-slate-50/50 to-white overflow-hidden z-10"
    >
      {/* Soft lighting radial ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-blue-200/30 via-indigo-200/20 to-purple-200/20 rounded-full blur-3xl pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="hero-badge">
          <HeroBadge />
        </div>

        <div className="hero-heading">
          <HeroHeading />
        </div>

        <div className="hero-subheading">
          <HeroSubheading />
        </div>

        <div className="hero-cta">
          <HeroCTA />
        </div>

        <div className="hero-pillars">
          <HeroPillars />
        </div>

        <div className="hero-stats">
          <HeroStats />
        </div>
      </div>
    </section>
  );
};

export default HeroContainer;
