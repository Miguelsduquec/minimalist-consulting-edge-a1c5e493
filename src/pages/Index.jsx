
import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Stats from '../components/Stats';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Index = () => {
  return (
    <div className="page-container">
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
