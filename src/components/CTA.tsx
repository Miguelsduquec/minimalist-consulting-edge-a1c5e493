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
    <section id="calendly" className="bg-gradient-subtle px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="surface-panel-strong mb-8 rounded-2xl p-4 sm:mb-12 sm:p-6 lg:p-10">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4 text-center px-2">
            Schedule Your Free Discovery Call
          </h2>
          <p className="text-muted-foreground mb-6 sm:mb-8 text-center text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            Book a 30-minute consultation to explore how Intelligent Automation and Dynamics 365 can transform your operations
          </p>
          <div className="overflow-hidden rounded-lg border border-border/70 bg-background/65 p-2 sm:p-4">
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/miguel-duquec/30min"
              style={{ minWidth: '0', height: '600px', width: '100%' }}
            ></div>
          </div>
        </div>

        <div className="surface-panel rounded-2xl p-6 text-center sm:p-8 lg:p-12">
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
              className="group mx-auto flex flex-wrap items-center justify-center gap-2 px-2 text-center text-lg font-light text-foreground transition-colors hover:text-primary sm:flex-nowrap sm:gap-3 sm:text-xl md:text-2xl lg:text-3xl"
            >
              <span className="break-all">(+351) 914 394 752</span>
              <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
            </button>
          </div>
          
          <div className="border-t border-border pt-6 sm:pt-8">
            <h5 className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3 sm:mb-4">Email</h5>
            <button
              onClick={handleEmailClick}
              className="group mx-auto flex flex-wrap items-center justify-center gap-2 break-all px-2 text-center text-base font-light text-foreground transition-colors hover:text-primary sm:flex-nowrap sm:gap-3 sm:text-lg md:text-xl lg:text-2xl xl:text-3xl"
            >
              <span>info@polped.com</span>
              <ArrowRight className="h-4 w-4 flex-shrink-0 transition-transform group-hover:translate-x-1 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
