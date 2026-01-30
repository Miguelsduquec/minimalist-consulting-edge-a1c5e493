import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  const handlePhoneClick = () => {
    window.open('https://wa.me/351914394752', '_blank');
  };

  const handleEmailClick = () => {
    window.open('mailto:info@polped.com', '_blank');
  };

  return (
    <section id="calendly" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-4xl mx-auto">
        {/* Calendly Integration */}
        <div className="bg-card rounded-2xl p-6 sm:p-10 border border-border mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
            Schedule Your Free Discovery Call
          </h2>
          <p className="text-muted-foreground mb-8 text-center text-base sm:text-lg max-w-2xl mx-auto">
            Book a 30-minute consultation to explore how Intelligent Automation and Dynamics 365 can transform your operations
          </p>
          <div className="bg-secondary/30 rounded-lg p-4">
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/miguel-duquec/30min"
              style={{ minWidth: '280px', height: '600px' }}
            ></div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="bg-card rounded-2xl p-8 sm:p-12 border border-border text-center">
          <h3 className="text-base sm:text-lg text-muted-foreground mb-4">Office</h3>
          <div className="mb-8">
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-foreground">
              R. Dom Pedro V 70<br />Lisbon, Portugal
            </div>
          </div>
          
          <div className="border-t border-border pt-8 mb-8">
            <h5 className="text-base sm:text-lg text-muted-foreground mb-4">Phone</h5>
            <button
              onClick={handlePhoneClick}
              className="text-xl sm:text-2xl md:text-3xl font-light text-foreground hover:text-primary transition-colors flex items-center justify-center gap-3 mx-auto group"
            >
              (+351) 914 394 752
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="border-t border-border pt-8">
            <h5 className="text-base sm:text-lg text-muted-foreground mb-4">Email</h5>
            <button
              onClick={handleEmailClick}
              className="text-xl sm:text-2xl md:text-3xl font-light text-foreground hover:text-primary transition-colors flex items-center justify-center gap-3 mx-auto group break-all"
            >
              info@polped.com
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
