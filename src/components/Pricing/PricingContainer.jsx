import React, { useState } from 'react';
import PricingHeader from './PricingHeader';
import PricingCard from './PricingCard';

export const PricingContainer = () => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const starterPrice = billingCycle === 'monthly' ? 640 : 576;
  const growthPrice = billingCycle === 'monthly' ? 840 : 756;
  const fullTimePrice = billingCycle === 'monthly' ? 960 : 864;

  const plans = [
    {
      title: 'STARTER',
      price: starterPrice,
      description: '20 hours per week at $8/hour — part-time support to get consistent calling started.',
      features: [
        'Dedicated assistant, 20 hrs/week',
        'Cold calling & lead follow-up',
        'Lead qualification & booking',
        'CRM updates + weekly report'
      ],
      buttonText: 'Get started',
      isPopular: false
    },
    {
      title: 'GROWTH',
      price: growthPrice,
      description: '30 hours per week at $7/hour — serious daily coverage for a growing pipeline.',
      features: [
        'Dedicated assistant, 30 hrs/week',
        'Everything in Starter',
        'Speed-to-lead coverage',
        'Database reactivation',
        'Call recordings on request'
      ],
      buttonText: 'Start with Growth',
      isPopular: true
    },
    {
      title: 'FULL-TIME',
      price: fullTimePrice,
      description: '40 hours per week at $6/hour — a full-time team member at our best rate.',
      features: [
        'Full-time dedicated assistant',
        'Everything in Growth',
        'Best hourly rate — $6/hr',
        'Daily reporting',
        'Founder-led quality checks'
      ],
      buttonText: 'Go Full-Time',
      isPopular: false
    }
  ];

  return (
    <section id="pricing" className="py-24 bg-white relative z-10 border-t border-slate-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <PricingHeader 
          billingCycle={billingCycle} 
          setBillingCycle={setBillingCycle} 
        />

        {/* Large Rounded Backdrop Card Container Box expanded to max-w-6xl for 3 columns */}
        <div className="max-w-6xl mx-auto p-4 sm:p-6 bg-[#F4F4F6] rounded-[48px] grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch mt-16 shadow-inner">
          {plans.map((plan, idx) => (
            <PricingCard 
              key={idx}
              title={plan.title}
              description={plan.description}
              price={plan.price}
              isPopular={plan.isPopular}
              buttonText={plan.buttonText}
              features={plan.features}
            />
          ))}
        </div>

      </div>
    </section>
  );
};

export default PricingContainer;
