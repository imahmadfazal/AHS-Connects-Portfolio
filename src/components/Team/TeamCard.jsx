import React from 'react';

export const TeamCard = ({ name, role, image, facebookUrl = '#', linkedinUrl = '#', twitterUrl = '#' }) => {
  return (
    <div className="flex flex-col items-center group text-center space-y-4">
      {/* Highly Rounded Image Wrapper with Hover Effects */}
      <div className="relative w-full aspect-[4/5] rounded-[52px] overflow-hidden bg-[#F3F4F6] border border-slate-200 shadow-md group-hover:shadow-lg transition-all duration-300">
        
        {/* Core Profile Headshot */}
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
        />

        {/* Inner White Glow/Border & Inset Shadow on Hover */}
        <div className="absolute inset-0 border-0 group-hover:border-4 group-hover:border-white group-hover:shadow-[inset_0_0_40px_8px_rgba(255,255,255,0.85)] transition-all duration-300 rounded-[52px] pointer-events-none z-10" />

        {/* Subtle Darkening Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-all duration-300 pointer-events-none z-0" />

        {/* Floating Social Media Buttons (Slide up & Fade in) */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-3 z-20 transition-all duration-350 ease-out translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100">
          <a
            href={facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook Profile"
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all duration-200 shadow-lg"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M9 8H7v3h2v9h3v-9h3.6l.4-3H12V6c0-.9.1-1.2 1-1.2h2V1.5c-.8-.1-2.4-.2-3.8-.2C8.3 1.3 7 3.2 7 5.7V8h2z" />
            </svg>
          </a>

          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all duration-200 shadow-lg"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <a
            href={twitterUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="X Profile"
            className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white hover:bg-white hover:text-slate-950 transition-all duration-200 shadow-lg"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
        </div>

      </div>

      {/* Name & Role Centered Below */}
      <div className="space-y-1">
        <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          {name}
        </h3>
        <p className="text-xs sm:text-sm font-semibold text-slate-500">
          ({role})
        </p>
      </div>
    </div>
  );
};

export default TeamCard;
