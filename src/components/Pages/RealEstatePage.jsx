import React, { useEffect } from 'react';
import gsap from 'gsap';
import ServiceCard from '../Services/ServiceCard';
import WorkflowTimeline from '../Workflow/WorkflowTimeline';
import WhyRealtorGrowth from './WhyRealtorGrowth';
import PricingContainer from '../Pricing/PricingContainer';
import ContactContainer from '../Contact/ContactContainer';
import FooterContainer from '../Footer/FooterContainer';
import { 
  Headphones, 
  PhoneCall, 
  Magnet, 
  RefreshCw, 
  Database 
} from 'lucide-react';

export const RealEstatePage = () => {
  // Scroll to top and trigger stagger animations on load
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });

    // GSAP page hero reveals
    gsap.fromTo(
      '.realestate-hero-item',
      { y: 35, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'power3.out' }
    );
  }, []);

  const marqueeItems = [
    "ASCEND GROUP",
    "PEENA GROUP",
    "GROWTH VERO",
    "The Agency Texas",
    "Individual Agents & Teams"
  ];

  const realEstateServices = [
    {
      icon: Headphones,
      title: 'Virtual Assistant Desk',
      description: 'Dedicated virtual assistants handling day-to-day administrative support, schedule coordination, and client communications.',
      features: ['24/7 inbox management', 'Calendar & appointment booking', 'Transaction coordination support'],
      pillar: 1
    },
    {
      icon: PhoneCall,
      title: 'Cold Calling Operations',
      description: 'Professional outbound telemarketing teams calling expired listings, FSBO, and geographic farming directories.',
      features: ['High-conversion scripts', 'Live transfer options', 'Full callback logging & reports'],
      pillar: 1
    },
    {
      icon: Magnet,
      title: 'Lead Generation Campaigns',
      description: 'Targeted multi-channel ad operations generating prospective buyer & seller leads across social and search ads.',
      features: ['Ad campaign creative & setup', 'Inbound lead landing pages', 'Continuous bidding optimization'],
      pillar: 1
    },
    {
      icon: RefreshCw,
      title: 'Lead Follow-Up & Nurturing',
      description: 'Continuous marketing automation flow coupled with human outreach to follow up and convert old leads.',
      features: ['Multi-channel drip sequences', 'Live call verification', 'Speed-to-lead rapid contact'],
      pillar: 1
    },
    {
      icon: Database,
      title: 'CRM Setup & Administration',
      description: 'Custom configuration and management of platforms like KVCore, Chime, Follow Up Boss, and Salesforce.',
      features: ['Custom workflow automation', 'Drip campaign integration', 'Clean database deduplication'],
      pillar: 1
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      
      {/* 1. Spacer for the sticky bridged navbar */}
      <div className="h-24 md:h-28" />

      {/* 2. Visual Split Video Hero Section */}
      <section className="px-4 pt-4 pb-8 md:pt-6 md:pb-12">
        <div className="w-[90%] mx-auto max-w-7xl flex flex-col lg:flex-row items-stretch justify-between gap-12 lg:min-h-[500px]">
          
          {/* Left Column: Text Content */}
          <div className="w-full lg:w-[48%] flex flex-col items-start justify-center text-left space-y-6 py-4">
            
            <span className="realestate-hero-item opacity-0 inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-blue-600 bg-blue-50 rounded-full border border-blue-100">
              Real Estate Operations
            </span>
            
            <h1 className="realestate-hero-item opacity-0 text-4xl sm:text-6xl md:text-7xl font-black text-slate-900 tracking-tight leading-none">
              Real Estate Operations Desk
            </h1>
            
            <p className="realestate-hero-item opacity-0 text-sm sm:text-base font-semibold leading-relaxed text-slate-500 max-w-xl">
              Accelerate your conversion rates, scale listing bookings, and streamline database nurturing with our dedicated cold calling desks, custom CRM setup, and automated lead generation. We deploy professional operators trained in expired listings, FSBO scripts, and geographical farming to keep your pipeline full while freeing your agents to focus entirely on closing deals.
            </p>

          </div>

          {/* Right Column: Loop/Muted Video Showcase */}
          <div className="realestate-hero-item opacity-0 w-full lg:w-[48%] rounded-[36px] md:rounded-[48px] overflow-hidden bg-slate-900 border border-slate-200/80 shadow-2xl relative h-[350px] sm:h-[450px] lg:h-[540px] select-none shrink-0">
            <video 
              src="/videos/realestateherosecvid.mp4" 
              autoPlay={true}
              loop={true}
              muted={true}
              playsInline={true}
              className="w-full h-full object-cover"
            />
          </div>

        </div>
      </section>

      {/* 2.5 Infinite Loop Horizontal Feature Banner with Static Header Label (Expanded height and text) */}
      <section className="w-full bg-slate-950 border-y border-white/5 py-8 overflow-hidden relative select-none">
        {/* Encapsulated infinite keyframe style */}
        <style>{`
          @keyframes marquee {
            0% { transform: translateX(0%); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee-loop {
            display: flex;
            width: max-content;
            animation: marquee 38s linear infinite;
          }
          .animate-marquee-loop:hover {
            animation-play-state: paused;
          }
        `}</style>

        {/* Structured layout for static header text and scrolling track */}
        <div className="w-[90%] mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          {/* Static Intro Header Label (Larger font size) */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="text-[12px] md:text-[13px] font-black uppercase tracking-widest text-slate-400">
              Trusted Partners
            </span>
            <span className="w-2 h-2 rounded-full bg-slate-800 hidden md:block" />
          </div>

          {/* Scrolling Marquee Loop */}
          <div className="overflow-hidden flex-1 relative w-full">
            <div className="animate-marquee-loop flex items-center gap-20">
              
              {/* List items first time (Bigger typography and glowing bullets) */}
              {marqueeItems.map((item, idx) => (
                <div key={`item-1-${idx}`} className="flex items-center gap-8 shrink-0">
                  <span className="text-[16px] md:text-[20px] font-black uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                    {item}
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
                </div>
              ))}

              {/* List items duplicate to ensure seamless wrap loop */}
              {marqueeItems.map((item, idx) => (
                <div key={`item-2-${idx}`} className="flex items-center gap-8 shrink-0">
                  <span className="text-[16px] md:text-[20px] font-black uppercase tracking-widest text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]">
                    {item}
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.9)]" />
                </div>
              ))}

            </div>
          </div>

        </div>
      </section>

      {/* 3. Services Grid (Filtered Real Estate Services) */}
      <section className="py-24 bg-white border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16 text-center space-y-3">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
              Our Focused Capabilities
            </h2>
            <p className="max-w-2xl mx-auto text-slate-400 font-semibold text-sm">
              We handle the cold outreach, appointments, and administration so you can focus on closing deals.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {realEstateServices.map((service, idx) => (
              <ServiceCard key={idx} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Workflow Timeline */}
      <WorkflowTimeline />

      {/* 4.5 Why Realtor Growth Features */}
      <WhyRealtorGrowth />

      {/* 4.8 Hourly Pricing Plans */}
      <PricingContainer />

      {/* 5. Contact & Footer */}
      <ContactContainer />
      <FooterContainer />

    </div>
  );
};

export default RealEstatePage;
