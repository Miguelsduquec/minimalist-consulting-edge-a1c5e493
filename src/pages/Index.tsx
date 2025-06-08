
import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import UseCases from '@/components/UseCases';
import Services from '@/components/Services';
import Stats from '@/components/Stats';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <About />
      <UseCases />
      <Services />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
