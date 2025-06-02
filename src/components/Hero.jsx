
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            Empower Your Business with
            <span className="hero-title-accent">Power Platform & Dynamics 365</span>
          </h1>
          <p className="hero-description">
            Expert consulting services to automate processes, integrate AI solutions, and enhance 
            efficiency through Microsoft Power Platform and Dynamics 365. Transform your business 
            operations with tailored automation solutions.
          </p>
          <div className="hero-buttons">
            <Button size="lg" className="hero-button-primary">
              Start Your Automation Journey
              <ArrowRight className="hero-icon" />
            </Button>
            <Button variant="outline" size="lg" className="hero-button-secondary">
              View Service Packages
            </Button>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="hero-trust">
          <p className="hero-trust-text">Specialized in Insurance, Finance, Healthcare & Manufacturing</p>
          <div className="hero-trust-badges">
            <div className="trust-badge">Microsoft</div>
            <div className="trust-badge">Power Platform</div>
            <div className="trust-badge">Dynamics 365</div>
            <div className="trust-badge">Azure</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
