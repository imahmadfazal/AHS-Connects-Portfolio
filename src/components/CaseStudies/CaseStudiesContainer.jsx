import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CaseStudiesHeader from './CaseStudiesHeader';
import CaseStudyCard from './CaseStudyCard';

gsap.registerPlugin(ScrollTrigger);

export const CaseStudiesContainer = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%', // start when top of section is 80% down viewport
          toggleActions: 'play none none none'
        }
      });

      tl.fromTo(
        '.case-badge',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' }
      )
        .fromTo(
          '.case-title',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.case-desc',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
          '-=0.4'
        )
        .fromTo(
          '.case-card',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', stagger: 0.18 },
          '-=0.3'
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const casesList = [
    {
      title: 'Scaling Outbound Calls & CRM Integration for Elite Metro Group',
      category: 'Real Estate Growth Facilities',
      metric: '+320% Listings Booked',
      metricLabel: 'Outbound Appointment Conversion Rate',
      description: 'A top-producing regional agency needed dedicated lead outreach and automated follow-up to support their buyer/seller client base.',
      points: [
        'Organized a dedicated 4-person Cold Calling & Admin team.',
        'Structured lead nurturing automation triggering SMS and instant calls.',
        'Migrated client database to Follow Up Boss with zero data loss.'
      ],
      tags: ['Cold Calling', 'KVCore CRM', 'Lead Follow-up'],
      pillar: 1
    },
    {
      title: 'Bespoke AI Assistant & Auto-CRM Integration for Apex Tech Brokers',
      category: 'IT & AI Engineering',
      metric: '-45% Admin Workload',
      metricLabel: 'Operational Efficiency Boost',
      description: 'A commercial real estate group required an automation engine to qualify web leads and sync records directly to custom systems.',
      points: [
        'Built custom conversational AI agent capturing buyer intent.',
        'Synchronized CRM tools automatically with qualified prospect data.',
        'Designed custom corporate web platform on React and Tailwind.'
      ],
      tags: ['React Studio', 'AI Integration', 'Custom CRM sync'],
      pillar: 2
    },
    {
      title: 'Automated Real Estate Lead Nurturing Platform',
      category: 'Real Estate Growth Facilities',
      metric: '98.6% Response Rate',
      metricLabel: 'Client Engagement Metric',
      description: 'A luxury real estate team wanted to re-engage dead leads without overwhelming their active agents.',
      points: [
        'Created optimized follow-up sequences via SMS and email.',
        'Automated live transfers to active agents when a lead expressed interest.',
        'Cleaned and segmented database of over 10,000 cold prospects.'
      ],
      tags: ['Lead Nurturing', 'FUB integration', 'Speed-to-lead'],
      pillar: 1
    }
  ];

  return (
    <section 
      ref={containerRef}
      id="case-studies" 
      className="py-24 bg-slate-50/50 relative z-10 border-t border-slate-200/50 backdrop-blur-md"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <CaseStudiesHeader />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {casesList.map((c, idx) => (
            <div key={idx} className="case-card opacity-0">
              <CaseStudyCard {...c} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudiesContainer;
