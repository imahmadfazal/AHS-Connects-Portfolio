import React, { useState } from 'react';
import { Send, CheckCircle } from 'lucide-react';

export const ContactForm = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    pillar: 'both',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulation
    setIsSubmitted(true);
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div id="contact-form" className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-xl">
      {isSubmitted ? (
        <div className="text-center py-12 space-y-4">
          <div className="w-16 h-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4 border border-emerald-100">
            <CheckCircle className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold text-slate-900">Message Received!</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Thank you for reaching out to AHS Connects. A strategy advisor will contact you within one business day.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="text-xs font-bold text-indigo-600 hover:text-indigo-700 uppercase tracking-widest pt-4"
          >
            Send another message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formState.name}
                onChange={handleChange}
                placeholder="John Doe"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formState.phone}
                onChange={handleChange}
                placeholder="(555) 000-0000"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
              />
            </div>
          </div>

          <div>
            <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              required
              value={formState.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            />
          </div>

          <div>
            <label htmlFor="pillar" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Interest Area
            </label>
            <select
              id="pillar"
              name="pillar"
              value={formState.pillar}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all"
            >
              <option value="real-estate">Real Estate Facilities (VAs, Cold Calling, CRM)</option>
              <option value="it-ai">IT & AI Engineering (Custom Software, Integrations)</option>
              <option value="both">Both Pillars / General Growth Inquiry</option>
            </select>
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Project Details or Request
            </label>
            <textarea
              id="message"
              name="message"
              rows="4"
              required
              value={formState.message}
              onChange={handleChange}
              placeholder="Describe your current bottlenecks or scope requirements..."
              className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-800 focus:outline-none focus:border-indigo-500 focus:bg-white transition-all resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-slate-900 hover:bg-slate-800 rounded-xl transition-all shadow-md shadow-slate-900/10 hover:shadow-lg active:scale-98"
          >
            <span>Send Message</span>
            <Send className="w-4 h-4 text-indigo-300" />
          </button>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
