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
        <div className="bg-card rounded-2xl p-4 sm:p-6 lg:p-10 border border-border mb-8 sm:mb-12">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-center px-2">
            Schedule Your Free Discovery Call
          </h2>
          <p className="text-muted-foreground mb-6 sm:mb-8 text-center text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            Book a 30-minute consultation to explore how Intelligent Automation and Dynamics 365 can transform your operations
          </p>
          <div className="bg-secondary/30 rounded-lg p-2 sm:p-4 overflow-hidden">
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/miguel-duquec/30min"
              style={{ minWidth: '280px', height: '600px', width: '100%' }}
            ></div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="bg-card rounded-2xl p-6 sm:p-8 lg:p-12 border border-border text-center">
          <h3 className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3 sm:mb-4">Office</h3>
          <div className="mb-6 sm:mb-8">
            <div className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-foreground px-2">
              R. Dom Pedro V 70<br />Lisbon, Portugal
            </div>
          </div>
          
          <div className="border-t border-border pt-6 sm:pt-8 mb-6 sm:mb-8">
            <h5 className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3 sm:mb-4">Phone</h5>
            <button
              onClick={handlePhoneClick}
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-light text-foreground hover:text-primary transition-colors flex items-center justify-center gap-2 sm:gap-3 mx-auto group px-2"
            >
              <span className="break-all">(+351) 914 394 752</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 transform group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </button>
          </div>
          
          <div className="border-t border-border pt-6 sm:pt-8">
            <h5 className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3 sm:mb-4">Email</h5>
            <button
              onClick={handleEmailClick}
              className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-light text-foreground hover:text-primary transition-colors flex items-center justify-center gap-2 sm:gap-3 mx-auto group break-all px-2"
            >
              <span>info@polped.com</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 transform group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
