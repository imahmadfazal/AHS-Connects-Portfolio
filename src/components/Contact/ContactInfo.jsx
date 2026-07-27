import React from 'react';
import { Mail, Phone, MapPin, Sparkles, PhoneCall } from 'lucide-react';

export const ContactInfo = () => {
  return (
    <div className="space-y-8">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 bg-indigo-50 px-3.5 py-1.5 rounded-full border border-indigo-100">
          Get in Touch
        </span>
        <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight mt-4 mb-6">
          Ready to Scale? Let's Connect.
        </h2>
        <p className="text-base text-slate-600">
          Contact our team to get a quote on virtual assistance, schedule a strategy audit, or scope a custom AI/software development pipeline.
        </p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-4 items-center">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
            <Mail className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Email Us</h4>
            <a href="mailto:hello@ahsconnects.com" className="text-slate-800 font-bold hover:text-indigo-600 text-sm">
              hello@ahsconnects.com
            </a>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
            <Phone className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Call Desk</h4>
            <a href="tel:+18005550199" className="text-slate-800 font-bold hover:text-indigo-600 text-sm">
              +1 (800) 555-0199
            </a>
          </div>
        </div>

        <div className="flex gap-4 items-center">
          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-600 shrink-0">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Headquarters</h4>
            <p className="text-slate-800 font-bold text-sm">
              100 Innovation Way, Suite 400, Austin, TX
            </p>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-gradient-to-r from-slate-900 to-indigo-950 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10">
          <h4 className="font-bold flex items-center gap-2 mb-2">
            <PhoneCall className="w-5 h-5 text-emerald-400 animate-pulse" />
            <span>Need Immediate Real Estate VAs?</span>
          </h4>
          <p className="text-xs text-slate-300 leading-relaxed mb-4">
            We have qualified, pre-trained virtual assistants ready to deploy within 48 hours for lead scrubbing, cold calling, and admin desk operations.
          </p>
          <a href="#contact-form" className="text-xs font-bold text-indigo-300 hover:text-white uppercase tracking-wider flex items-center gap-1.5">
            <span>Fast-track Onboarding</span>
            <span>→</span>
          </a>
        </div>
        <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
      </div>
    </div>
  );
};

export default ContactInfo;
