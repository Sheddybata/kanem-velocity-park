import React from 'react';
import Hero from './Hero';
import Introduction from './Introduction';
import WhyMaiduguri from './WhyMaiduguri';
import Features from './Features';
import PartnershipCall from './PartnershipCall';
import SustainableAndSocialImpact from './SustainableAndSocialImpact';
import InteractiveBooking from './InteractiveBooking';
import Stats from './Stats';
import Footer from './Footer';
import { Toaster } from '@/components/ui/toaster';

const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Introduction />
      <WhyMaiduguri />
      <Features />
      <PartnershipCall />
      <SustainableAndSocialImpact />
      <InteractiveBooking />
      <Stats />
      <Footer />
      <Toaster />
    </div>
  );
};

export default AppLayout;