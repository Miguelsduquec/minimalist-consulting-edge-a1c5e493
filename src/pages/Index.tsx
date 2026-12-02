import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import SEOHead from '@/components/SEOHead';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Services from '@/components/Services';
import UseCases from '@/components/UseCases';
import About from '@/components/About';
import CTA from '@/components/CTA';
import Footer from '@/components/Footer';
import { CONTACT_HASH, scrollToContactSection } from '@/utils/contact';

const Index = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash !== CONTACT_HASH) {
      return;
    }

    const timer = window.setTimeout(() => {
      scrollToContactSection('auto');
    }, 120);

    return () => window.clearTimeout(timer);
  }, [location.hash]);

  return (
    <div className="min-h-screen bg-background">
      <SEOHead path="/" />
      <Navbar />
      <Hero />
      <Services />
      <UseCases />
      <About />
      <CTA />
      <Footer />
    </div>
  );
};

export default Index;
