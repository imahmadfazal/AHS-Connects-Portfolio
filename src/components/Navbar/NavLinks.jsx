import React from 'react';
import { Compass, Terminal } from 'lucide-react';

export const NavLinks = () => {
  const links = [
    { 
      name: 'Real Estate Ops', 
      href: '#real-estate',
      icon: Compass,
      badge: 'Facilities'
    },
    { 
      name: 'IT & AI Solutions', 
      href: '#it-ai',
      icon: Terminal,
      badge: 'Engineering'
    },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#case-studies' },
    { name: 'About AHS', href: '#about' },
  ];

  return (
    <nav className="hidden md:flex items-center gap-1 bg-slate-100/70 p-1.5 rounded-full border border-slate-200/80 backdrop-blur-md">
      {links.map((link) => {
        const Icon = link.icon;
        return (
          <a
            key={link.name}
            href={link.href}
            className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 hover:text-slate-900 rounded-full hover:bg-white hover:shadow-xs transition-all duration-200 group"
          >
            {Icon && <Icon className="w-4 h-4 text-slate-500 group-hover:text-indigo-600 transition-colors" />}
            <span>{link.name}</span>
            {link.badge && (
              <span className="text-[10px] px-1.5 py-0.5 font-semibold bg-indigo-50 text-indigo-600 rounded-full border border-indigo-100">
                {link.badge}
              </span>
            )}
          </a>
        );
      })}
    </nav>
  );
};

export default NavLinks;
