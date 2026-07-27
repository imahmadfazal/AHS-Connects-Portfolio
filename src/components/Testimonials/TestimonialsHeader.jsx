import React from 'react';

export const TestimonialsHeader = () => {
  return (
    <div className="text-left max-w-3xl mb-0">
      <span className="text-xs font-extrabold uppercase tracking-widest text-slate-800 bg-slate-100 px-3.5 py-1.5 rounded-full border border-slate-200">
        Client Testimonials
      </span>
      <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-4">
        What Our Partners Say About Us
      </h2>
      <p className="text-base sm:text-lg text-slate-600">
        Hear directly from the team leads, agency owners, and tech companies we have helped scale.
      </p>
    </div>
  );
};

export default TestimonialsHeader;
