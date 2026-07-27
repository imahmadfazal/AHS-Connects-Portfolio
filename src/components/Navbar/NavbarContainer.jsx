import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Orbit, Menu, X } from 'lucide-react';

export const NavbarContainer = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { name: 'Real Estate Ops', href: '/real-estate-ops' },
    { name: 'IT & AI Solutions', href: '/#it-ai' },
    { name: 'Services', href: '/#services' },
    { name: 'Testimonials', href: '/#testimonials' },
    { name: 'Pricing', href: '/#pricing' }
  ];

  // Custom SVG path for smooth organic metaball bridges scaled to h-18 (72px)
  // Replaced fill with text-slate-950/85 matching the capsule opacity
  const MetaballBridge = () => (
    <svg className="w-4 h-18 text-slate-950/85 fill-current shrink-0 -mx-[3px] z-10" viewBox="0 0 16 72">
      <path d="M0,18 C4,18 6,26 8,26 C10,26 12,18 16,18 L16,54 C12,54 10,46 8,46 C6,46 4,54 0,54 Z" />
    </svg>
  );

  return (
    <>
      {/* ================= DESKTOP FLOATING GLASSY CAPSULE NAVBAR ================= */}
      <div className="hidden lg:flex fixed top-6 left-1/2 -translate-x-1/2 z-50 items-center justify-center select-none drop-shadow-[0_12px_30px_rgba(0,0,0,0.18)] flex-row flex-nowrap whitespace-nowrap">
        
        {/* Capsule 1: Logo Monogram Circle (Removed outer border to merge with bridge) */}
        <Link 
          to="/"
          className="w-18 h-18 rounded-full bg-slate-950/85 backdrop-blur-xl flex items-center justify-center relative z-20 group transition-transform duration-350 active:scale-95 shrink-0"
        >
          {/* Inner White core circle */}
          <div className="w-13 h-13 rounded-full bg-white flex items-center justify-center text-slate-950 group-hover:scale-105 transition-transform duration-300">
            <Orbit className="w-6.5 h-6.5 text-slate-950 group-hover:rotate-45 transition-transform duration-500" />
          </div>
        </Link>

        {/* Bridge 1 */}
        <MetaballBridge />

        {/* Capsule 2: Navigation Links (Removed outer border to merge with bridge) */}
        <div className="h-18 bg-slate-950/85 backdrop-blur-xl rounded-full px-5 flex items-center justify-center relative z-20 shrink-0">
          <div className="border border-white/10 rounded-full px-7 h-12 flex items-center justify-center gap-2 text-white text-[13px] font-bold uppercase tracking-wider flex-row flex-nowrap whitespace-nowrap">
            {links.map((link, idx) => (
              <React.Fragment key={idx}>
                <Link 
                  to={link.href}
                  className="whitespace-nowrap px-4 py-2 rounded-full text-slate-300 hover:text-white hover:bg-white/10 hover:scale-105 active:scale-95 transition-all duration-250 font-extrabold"
                >
                  {link.name}
                </Link>
                {idx < links.length - 1 && (
                  <span className="text-white/10 font-normal self-center px-1">|</span>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Bridge 2 */}
        <MetaballBridge />

        {/* Capsule 3: CTA Action Button (Removed outer border to merge with bridge) */}
        <div className="h-18 bg-slate-950/85 backdrop-blur-xl rounded-full px-4 flex items-center justify-center relative z-20 shrink-0">
          <a 
            href="#contact"
            className="whitespace-nowrap border border-white/10 rounded-full px-9 h-12 flex items-center justify-center bg-transparent text-white text-[13px] font-black uppercase tracking-wider hover:bg-white hover:text-slate-950 hover:border-white hover:scale-105 active:scale-95 transition-all duration-300 shadow-md"
          >
            Book Consultation
          </a>
        </div>

      </div>

      {/* ================= MOBILE/TABLET STICKY NAVBAR ================= */}
      <header className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200/60 flex items-center justify-between px-4 z-50 shadow-xs">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-slate-950 flex items-center justify-center text-white">
            <Orbit className="w-5 h-5" />
          </div>
          <span className="text-sm font-black tracking-tight text-slate-900">AHS CONNECTS</span>
        </Link>

        {/* Toggle Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
          className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-800 hover:bg-slate-200 transition-colors"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Menu Panel */}
      <div 
        className={`lg:hidden fixed inset-0 bg-white/98 backdrop-blur-lg z-40 pt-20 px-6 transition-all duration-300 ${
          mobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col gap-5 text-left pt-6">
          {links.map((link, idx) => (
            <Link
              key={idx}
              to={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-lg font-extrabold text-slate-800 hover:text-indigo-600 transition-colors border-b border-slate-100 pb-3"
            >
              {link.name}
            </Link>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="w-full py-4 rounded-2xl bg-slate-950 text-white font-extrabold text-center block mt-4 hover:bg-slate-900 shadow-md"
          >
            Book Consultation
          </a>
        </nav>
      </div>
    </>
  );
};

export default NavbarContainer;
