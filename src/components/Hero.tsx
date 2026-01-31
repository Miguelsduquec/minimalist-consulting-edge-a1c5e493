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

      <div className="relative max-w-5xl mx-auto text-center z-10 px-4">
        {/* Microsoft Partner Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-border bg-secondary/50 backdrop-blur-sm mb-6 sm:mb-8">
          <div className="flex items-center gap-1">
            <svg width="16" height="16" className="sm:w-5 sm:h-5" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="11" height="11" fill="#F25022"/>
              <rect x="12" width="11" height="11" fill="#7FBA00"/>
              <rect y="12" width="11" height="11" fill="#00A4EF"/>
              <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
            </svg>
          </div>
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">Microsoft Partner</span>
          <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
          <span className="text-xs sm:text-sm font-medium text-muted-foreground">Available for Projects</span>

        </div>

        {/* Main Headline */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 leading-tight tracking-tight px-2">
          <span className="text-foreground">Automate. Integrate.</span>
          <br />
          <span className="text-gradient">Scale.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-3 sm:mb-4 max-w-3xl mx-auto leading-relaxed px-2">
          Intelligent Automation & Dynamics 365 consulting for high-performance operations.
        </p>
        
        <p className="text-sm sm:text-base md:text-lg text-muted-foreground/80 mb-8 sm:mb-10 max-w-2xl mx-auto px-2">
          Built for scalable operations, measurable ROI, and enterprise-grade reliability.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-2">
          <Button 
            size="lg" 
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 text-sm sm:text-base md:text-lg font-medium rounded-lg shadow-lg shadow-primary/25 transition-all hover:shadow-xl hover:shadow-primary/30 w-full sm:w-auto leading-tight"
            onClick={scrollToCalendly}
          >
            <Calendar className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span className="whitespace-nowrap">Book a Discovery Call</span>
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="border-border bg-secondary/50 text-foreground hover:bg-secondary px-4 py-4 sm:px-6 sm:py-5 md:px-8 md:py-6 text-sm sm:text-base md:text-lg font-medium rounded-lg w-full sm:w-auto leading-tight"
            onClick={scrollToServices}
          >
            <span className="whitespace-nowrap">Explore Services</span>
          </Button>
        </div>

        {/* Trust indicators */}
        <div className="mt-12 sm:mt-16 pt-6 sm:pt-8 border-t border-border/50 px-2">
          <p className="text-xs sm:text-sm text-muted-foreground mb-4 sm:mb-6">
            Trusted by enterprise environments across multiple industries
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 text-muted-foreground/60 text-xs sm:text-sm">
            <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-secondary/30">Insurance</span>
            <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-secondary/30">Energy & Utilities</span>
            <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-secondary/30">Manufacturing</span>
            <span className="px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg bg-secondary/30">Healthcare</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
