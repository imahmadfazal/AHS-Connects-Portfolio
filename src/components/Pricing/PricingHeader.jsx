import React from 'react';

export const PricingHeader = ({ billingCycle, setBillingCycle }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-5">
      {/* Small Badge */}
      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-500 bg-slate-100 rounded-full border border-slate-200">
        <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
        008 • PRICING
      </span>

      {/* Main Title & Subtitle */}
      <h2 className="text-4xl sm:text-6xl font-black text-slate-900 tracking-tight">
        Built for Growth at Every Stage
      </h2>
      <p className="max-w-2xl text-base sm:text-lg text-slate-500 font-medium">
        Choose the support tier that matches your pipeline size. No long lock-in contracts.
      </p>

      {/* Monthly / Annual Toggle Switch */}
      <div className="flex items-center gap-3 pt-6 select-none cursor-pointer">
        <span 
          onClick={() => setBillingCycle('monthly')}
          className={`text-xs font-black tracking-wider transition-colors duration-250 ${
            billingCycle === 'monthly' ? 'text-slate-900' : 'text-slate-400'
          }`}
        >
          MONTHLY
        </span>

        {/* Custom Toggle Switch Capsule */}
        <div 
          onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
          className="w-12 h-6 rounded-full bg-slate-200 p-0.5 transition-colors relative duration-300"
        >
          <div 
            className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-300 ${
              billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-0'
            }`}
          />
        </div>

        <span 
          onClick={() => setBillingCycle('annual')}
          className={`text-xs font-black tracking-wider transition-colors duration-250 ${
            billingCycle === 'annual' ? 'text-slate-900' : 'text-slate-400'
          }`}
        >
          ANNUALLY (SAVE 10%)
        </span>
      </div>
    </div>
  );
};

export default PricingHeader;
