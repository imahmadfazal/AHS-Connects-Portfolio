import React from 'react';

export const FooterLinks = () => {
  const columnLinks = [
    {
      title: 'Real Estate Facilities',
      links: [
        { label: 'Virtual Assistants', href: '#services' },
        { label: 'Cold Calling Outreach', href: '#services' },
        { label: 'CRM & System Admin', href: '#services' },
        { label: 'Lead Generation', href: '#services' }
      ]
    },
    {
      title: 'IT & AI Engineering',
      links: [
        { label: 'Custom App Engineering', href: '#services' },
        { label: 'Business Web Development', href: '#services' },
        { label: 'Bespoke LLM Tools', href: '#services' },
        { label: 'AI Web Integration', href: '#services' }
      ]
    },
    {
      title: 'Company',
      links: [
        { label: 'About AHS', href: '#about' },
        { label: 'Case Studies', href: '#case-studies' },
        { label: 'Careers Desk', href: '#contact' },
        { label: 'Book Consultation', href: '#contact' }
      ]
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
      {columnLinks.map((col, idx) => (
        <div key={idx} className="flex flex-col gap-4">
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-widest">
            {col.title}
          </h4>
          <ul className="space-y-2">
            {col.links.map((link, lIdx) => (
              <li key={lIdx}>
                <a
                  href={link.href}
                  className="text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default FooterLinks;
