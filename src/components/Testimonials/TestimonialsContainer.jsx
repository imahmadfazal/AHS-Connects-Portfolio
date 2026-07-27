import React from 'react';
import TestimonialsHeader from './TestimonialsHeader';
import TestimonialCard from './TestimonialCard';

import founderPortrait from '../../assets/founder_portrait.png';
import cooPortrait from '../../assets/coo_portrait.png';
import avatarDavid from '../../assets/avatar_david.png';
import avatarSarah from '../../assets/avatar_sarah.png';
import avatarMichael from '../../assets/avatar_michael.png';

export const TestimonialsContainer = () => {
  return (
    <section id="testimonials" className="py-24 bg-white/70 relative z-10 border-t border-slate-200/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="mb-16">
          <TestimonialsHeader />
        </div>

        {/* 3-Column Testimonial Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-start">
          
          {/* Column 1 */}
          <div className="flex flex-col gap-6">
            <TestimonialCard 
              type="cover"
              logoText="Logoipsum"
              title="How Puno Automated 80% of Lead Handling"
              image={founderPortrait}
            />
          </div>

          {/* Column 2 */}
          <div className="flex flex-col gap-6">
            <TestimonialCard 
              type="text"
              name="David Lee"
              role="Founder"
              company="Atodio Studio"
              image={avatarDavid}
              quote="We were spending hours on repetitive tasks. Their automation system saved us 30+ hours per week and dramatically improved our sales performance."
            />
            
            <TestimonialCard 
              type="text"
              name="Sarah Mitchell"
              role="COO"
              company="BrightPath SaaS"
              image={avatarSarah}
              quote="The IT integration and automated dashboards have streamlined our cross-departmental operations. An outstanding engineering team to collaborate with."
            />
          </div>

          {/* Column 3 */}
          <div className="flex flex-col gap-6">
            <TestimonialCard 
              type="text"
              name="Michael Tran"
              role="Founder & CEO"
              company="Skyline Realty Group"
              image={avatarMichael}
              quote="We reduced admin work by nearly 50% and doubled our qualified appointment bookings. The ROI was faster than we expected — and the system continues to scale with us."
            />

            <TestimonialCard 
              type="cover"
              logoText="Logoipsum"
              title="How Vertex Doubled Cold-Call Conversions"
              image={cooPortrait}
            />
          </div>

        </div>

      </div>
    </section>
  );
};

export default TestimonialsContainer;
