import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

const Hero = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 pb-12 px-4 sm:px-6 lg:px-8 bg-gradient-hero overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary/20 to-background opacity-90" />
      
      {/* Subtle grid pattern */}
      <div className="absolute inset-0 opacity-5" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground)) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-5xl mx-auto text-center z-10">
        {/* Microsoft Partner Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-secondary/50 backdrop-blur-sm mb-8">
          <div className="flex items-center gap-1">
            <div className="w-1 h-1 bg-accent rounded-full animate-pulse" />
            <svg width="20" height="20" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="11" height="11" fill="#F25022"/>
              <rect x="12" width="11" height="11" fill="#7FBA00"/>
              <rect y="12" width="11" height="11" fill="#00A4EF"/>
              <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
            </svg>
          </div>
          <span className="text-sm font-medium text-muted-foreground">Microsoft Partner • Available for Projects</span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight tracking-tight">
          <span className="text-foreground">Automate. Integrate.</span>
          <br />
          <span className="text-gradient">Scale.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-muted-foreground mb-4 max-w-3xl mx-auto leading-relaxed">
          Intelligent Automation & Dynamics 365 consulting for high-performance operations.
        </p>
        
        <p className="text-base sm:text-lg text-muted-foreground/80 mb-10 max-w-2xl mx-auto">
          Built for scalable operations, measurable ROI, and enterprise-grade reliability.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-medium rounded-lg shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 w-full sm:w-auto"
            onClick={scrollToCalendly}
          >
            <Calendar className="mr-2 h-5 w-5" />
            Book a Discovery Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-border bg-secondary/50 text-foreground hover:bg-secondary px-8 py-6 text-lg font-medium rounded-lg w-full sm:w-auto"
            onClick={scrollToServices}
          >
            Explore Services
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-16 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground mb-6">
            Trusted by enterprise environments across multiple industries
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-muted-foreground/60 text-sm">
            <span className="px-4 py-2 rounded-lg bg-secondary/30">Insurance</span>
            <span className="px-4 py-2 rounded-lg bg-secondary/30">Energy & Utilities</span>
            <span className="px-4 py-2 rounded-lg bg-secondary/30">Manufacturing</span>
            <span className="px-4 py-2 rounded-lg bg-secondary/30">Healthcare</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
