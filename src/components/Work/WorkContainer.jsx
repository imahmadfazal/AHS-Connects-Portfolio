import React, { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import WorkHeader from './WorkHeader';
import WorkCard from './WorkCard';
import WorkControls from './WorkControls';
import { Cpu, Terminal, Layers } from 'lucide-react';

import blackDroplet from '../../assets/black_droplet.png';
import blueCrystal from '../../assets/blue_crystal.png';
import goldTwist from '../../assets/gold_twist.png';

export const WorkContainer = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const isTransitioning = useRef(false);

  const slides = [
    {
      logo: Layers,
      logoText: 'LGPSM',
      title: 'AI Workflow Automation for SaaS Company',
      description: 'We analyze your workflows, bottlenecks, and revenue opportunities to deploy custom LLM tooling and context-aware business systems.',
      image: blackDroplet,
      stats: [
        { value: '+40%', label: 'Demo Booking' },
        { value: '+25%', label: 'Closing Rate' },
        { value: '3x', label: 'Engagement' }
      ]
    },
    {
      logo: Cpu,
      logoText: 'VertexCRM',
      title: 'Custom CRM Infrastructure for Real Estate',
      description: 'Migrating and automation of high-volume client databases to Follow Up Boss and KVCore with customized automated drip triggers.',
      image: blueCrystal,
      stats: [
        { value: '250K+', label: 'Leads Cleaned' },
        { value: '98%', label: 'System Uptime' },
        { value: '45h', label: 'Saved Weekly' }
      ]
    },
    {
      logo: Terminal,
      logoText: 'HorizonApp',
      title: 'Bespoke Cloud Web Platform Engineering',
      description: 'Engineered corporate websites and customized secure enterprise portals leveraging Vite, React, and highly optimized server-side stacks.',
      image: goldTwist,
      stats: [
        { value: '1.2s', label: 'Load Speeds' },
        { value: '99.9%', label: 'SEO Score' },
        { value: '150%', label: 'Lead Growth' }
      ]
    }
  ];

  // Smooth Fade-out & Fade-in transition for the slide cards
  const transitionToSlide = (nextIndex) => {
    if (isTransitioning.current) return;
    isTransitioning.current = true;

    gsap.to('.work-card-wrapper', {
      opacity: 0,
      y: -15,
      duration: 0.45,
      ease: 'power2.out',
      onComplete: () => {
        setActiveIndex(nextIndex);
        gsap.fromTo(
          '.work-card-wrapper',
          { opacity: 0, y: 15 },
          { 
            opacity: 1, 
            y: 0, 
            duration: 0.65, 
            ease: 'power2.out',
            onComplete: () => {
              isTransitioning.current = false;
            }
          }
        );
      }
    });
  };

  const handlePrev = () => {
    const nextIdx = activeIndex === 0 ? slides.length - 1 : activeIndex - 1;
    transitionToSlide(nextIdx);
  };

  const handleNext = () => {
    const nextIdx = activeIndex === slides.length - 1 ? 0 : activeIndex + 1;
    transitionToSlide(nextIdx);
  };

  // Auto-play interval triggers transitions every 4.0 seconds, resetting on activeIndex change
  useEffect(() => {
    const timer = setInterval(() => {
      handleNext();
    }, 4000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  return (
    <section id="work" className="py-24 bg-white/70 relative z-10 border-t border-slate-200/50 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <WorkHeader />

        <div className="relative w-full">
          {/* Active Slider Card Wrapper for smooth page transitions */}
          <div className="work-card-wrapper transition-all duration-300">
            <WorkCard {...slides[activeIndex]} />
          </div>

          {/* Navigation Controls */}
          <WorkControls onPrev={handlePrev} onNext={handleNext} />
        </div>
      </div>
    </section>
  );
};

export default WorkContainer;
