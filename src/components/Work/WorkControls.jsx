import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export const WorkControls = ({ onPrev, onNext }) => {
  return (
    <>
      {/* Left Navigation Arrow (Moved further outward from the cards) */}
      <button
        onClick={onPrev}
        aria-label="Previous slide"
        className="absolute left-[-30px] lg:left-[-60px] top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 bg-slate-900 text-white rounded-full flex items-center justify-center hover:bg-indigo-600 transition-all hover:scale-105 active:scale-95 shadow-md shadow-slate-950/20"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Right Navigation Arrow (Moved further outward from the cards) */}
      <button
        onClick={onNext}
        aria-label="Next slide"
        className="absolute right-[-30px] lg:right-[-60px] top-1/2 -translate-y-1/2 z-20 w-11 h-11 sm:w-13 sm:h-13 bg-slate-900 text-white rounded-full flex items-center justify-center hover:bg-indigo-600 transition-all hover:scale-105 active:scale-95 shadow-md shadow-slate-950/20"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </>
  );
};

export default WorkControls;
