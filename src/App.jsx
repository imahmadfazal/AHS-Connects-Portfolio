import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavbarContainer from './components/Navbar/NavbarContainer';
import HeroContainer from './components/Hero/HeroContainer';
import WorkContainer from './components/Work/WorkContainer';
import ServicesContainer from './components/Services/ServicesContainer';
import CaseStudiesContainer from './components/CaseStudies/CaseStudiesContainer';
import TestimonialsContainer from './components/Testimonials/TestimonialsContainer';
import PricingContainer from './components/Pricing/PricingContainer';
import TeamContainer from './components/Team/TeamContainer';
import AboutContainer from './components/About/AboutContainer';
import ContactContainer from './components/Contact/ContactContainer';
import FooterContainer from './components/Footer/FooterContainer';
import AntigravityCanvas from './components/Background/AntigravityCanvas';
import RealEstatePage from './components/Pages/RealEstatePage';

const HomePage = () => (
  <>
    {/* Hero Section Banner */}
    <HeroContainer />

    {/* What We've Built Carousel */}
    <WorkContainer />

    {/* Services & Facilities Circular Arch Grid */}
    <ServicesContainer />

    {/* Case Studies Staggered Grid */}
    <CaseStudiesContainer />

    {/* Testimonials */}
    <TestimonialsContainer />

    {/* Pricing Packages */}
    <PricingContainer />

    {/* Team Section */}
    <TeamContainer />

    {/* About Section */}
    <AboutContainer />

    {/* Contact Form & Desk */}
    <ContactContainer />

    {/* Footer Branding Links */}
    <FooterContainer />
  </>
);

function App() {
  return (
    <BrowserRouter>
      <div className="relative min-h-screen bg-slate-50 text-slate-800 antialiased overflow-x-hidden selection:bg-indigo-500 selection:text-white">
        {/* Dynamic Sprinkle Cursor Particle Background */}
        <AntigravityCanvas />

        {/* Floating Header Navigation Capsule */}
        <NavbarContainer />

        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/real-estate-ops" element={<RealEstatePage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
