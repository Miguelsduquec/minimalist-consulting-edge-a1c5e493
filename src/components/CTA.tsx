import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA = () => {
  const handlePhoneClick = () => {
    window.location.href = 'tel:+351914394752';
  };

  const handleEmailClick = () => {
    window.location.href = 'mailto:info@polped.com';
  };

  return (
    <section id="contact" className="bg-gradient-subtle px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="surface-panel-strong rounded-2xl p-6 text-center sm:p-8 lg:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Contact
          </p>
          <h2 className="mt-3 text-2xl font-bold text-foreground sm:text-3xl lg:text-4xl">
            Talk to Polped
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-muted-foreground sm:text-base lg:text-lg">
            If you want to discuss Microsoft Dynamics 365, Power Platform, automation or integrations, use the office contact details below and we will get back to you directly.
          </p>

          <div className="mt-8 border-t border-border pt-6 sm:mt-10 sm:pt-8">
            <h3 className="text-sm sm:text-base lg:text-lg text-muted-foreground mb-3 sm:mb-4">Office</h3>
          </div>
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
