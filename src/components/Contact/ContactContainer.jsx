import React from 'react';
import ContactInfo from './ContactInfo';
import ContactForm from './ContactForm';

export const ContactContainer = () => {
  return (
    <section id="contact" className="py-24 bg-white/70 relative z-10 border-t border-slate-200/50 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <ContactInfo />
          <ContactForm />
        </div>
      </div>
    </section>
  );
};

export default ContactContainer;
