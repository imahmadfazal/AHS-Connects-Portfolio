import React, { useState, useEffect, useRef } from 'react';
import ServicesHeader from './ServicesHeader';
import ServiceCard from './ServiceCard';
import { 
  Headphones, 
  PhoneCall, 
  Magnet, 
  RefreshCw, 
  Database, 
  Terminal,
  Layers,
  Sparkles,
  Bot
} from 'lucide-react';

export const ServicesContainer = () => {
  const servicesList = [
    // Pillar 1: Real Estate Facilities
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
    },

    // Pillar 2: IT & AI Engineering
    {
      icon: Terminal,
      title: 'Custom Software Development',
      description: 'End-to-end engineering of bespoke software systems built to solve specific business bottlenecks.',
      features: ['Secure API architectures', 'Scalable database backends', 'Cloud hosting & optimization'],
      pillar: 2
    },
    {
      icon: Layers,
      title: 'Corporate Web Applications',
      description: 'High-performance, modern, and SEO-optimized business websites and customer-facing web applications.',
      features: ['Vite, React & Next.js stack', 'Highly responsive UI layouts', 'Optimized fast loading speeds'],
      pillar: 2
    },
    {
      icon: Sparkles,
      title: 'Complex AI Tool Engineering',
      description: 'Design and deployment of bespoke Large Language Model (LLM) tooling, automated chat, and content generation engines.',
      features: ['Vector database integration', 'Retrieval-Augmented Gen (RAG)', 'Context-aware automated chat'],
      pillar: 2
    },
    {
      icon: Bot,
      title: 'Website AI Integrations',
      description: 'Plugging conversational AI assistants and automated customer agents natively into your existing digital sites.',
      features: ['Smart lead pre-qualification', 'Interactive custom helpdesks', 'CRM database synchronizations'],
      pillar: 2
    }
  ];

  const [isHovered, setIsHovered] = useState(false);
  const baseAngleRef = useRef(0);
  const cardRefs = useRef([]);
  const requestRef = useRef();

  // Radius values
  const rx = 530;
  const ry = 360;

  useEffect(() => {
    const tick = () => {
      if (!isHovered) {
        // Multiplied speed to 0.32 degrees per frame (twice as fast & fluid)
        baseAngleRef.current = (baseAngleRef.current + 0.32) % 360;
        
        // Directly update DOM element coordinates avoiding React render overhead
        cardRefs.current.forEach((el, idx) => {
          if (!el) return;
          const angle = (baseAngleRef.current + idx * (360 / servicesList.length)) % 360;
          const isTopArch = angle >= 180 && angle <= 360;
          
          const rad = (angle * Math.PI) / 180;
          const x = rx * Math.cos(rad);
          const y = ry * Math.sin(rad);

          const opacity = isTopArch ? Math.pow(Math.sin(rad) * -1, 0.7) : 0;
          const scale = isTopArch ? 0.88 + (Math.sin(rad) * -1) * 0.12 : 0.88;

          el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
          el.style.opacity = opacity;
          el.style.visibility = isTopArch ? 'visible' : 'hidden';
          el.style.pointerEvents = isTopArch && opacity > 0.15 ? 'auto' : 'none';
          el.style.zIndex = isTopArch ? Math.round(opacity * 10) : 0;
        });
      }
      requestRef.current = requestAnimationFrame(tick);
    };

    requestRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(requestRef.current);
  }, [isHovered, rx, ry, servicesList.length]);

  return (
    <section 
      id="services" 
      className="py-24 bg-white/70 relative z-10 border-t border-slate-200/50 backdrop-blur-md overflow-hidden min-h-[780px] flex flex-col justify-end items-center"
    >
      
      {/* Central Header - Returned back to inside/bottom center of the arch, shifted downward */}
      <div className="max-w-4xl mx-auto px-4 text-center z-20 relative pointer-events-auto pb-4 translate-y-8">
        <ServicesHeader />
      </div>

      {/* Top 180-Degree Arch Layout Space positioned around bottom center */}
      <div className="absolute w-[1100px] h-[780px] bottom-0 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        
        {servicesList.map((service, idx) => {
          const angle = (baseAngleRef.current + idx * (360 / servicesList.length)) % 360;
          const isTopArch = angle >= 180 && angle <= 360;
          const rad = (angle * Math.PI) / 180;
          const x = rx * Math.cos(rad);
          const y = ry * Math.sin(rad);

          return (
            <div
              key={idx}
              ref={(el) => { if (el) cardRefs.current[idx] = el; }}
              className="absolute left-1/2 bottom-0 -ml-[160px] origin-center will-change-transform"
              style={{
                transform: `translate3d(${x}px, ${y}px, 0)`,
                opacity: isTopArch ? 1 : 0,
                visibility: isTopArch ? 'visible' : 'hidden',
                pointerEvents: isTopArch ? 'auto' : 'none',
                zIndex: isTopArch ? 5 : 0
              }}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <div className="w-[320px]">
                <ServiceCard {...service} />
              </div>
            </div>
          );
        })}

      </div>

    </section>
  );
};

export default ServicesContainer;
