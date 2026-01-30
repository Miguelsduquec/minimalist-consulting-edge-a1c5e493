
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
    <section id="calendly" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Calendly Integration */}
        <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-xl mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4 text-center">
            Schedule Your Free Consultation
          </h2>
          <p className="text-gray-600 mb-4 sm:mb-6 text-center text-base sm:text-lg">
            Book a 30-minute consultation to explore how we can help automate your business
          </p>
          <div className="bg-gray-50 rounded-lg p-2 sm:p-4">
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/miguel-duquec/30min"
              style={{ minWidth: '280px', height: '600px' }}
            ></div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="bg-white rounded-2xl p-6 sm:p-12 shadow-xl text-center border border-gray-200">
          <h3 className="text-base sm:text-lg text-gray-500 mb-3 sm:mb-4">Office</h3>
          <div className="mb-6 sm:mb-8">
            <div className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900">
              R. Dom Pedro V 70<br />Lisbon, Portugal
            </div>
          </div>
          
          <div className="border-t border-gray-200 pt-6 sm:pt-8 mb-6 sm:mb-8">
            <h5 className="text-base sm:text-lg text-gray-500 mb-3 sm:mb-4">Phone</h5>
            <button
              onClick={handlePhoneClick}
              className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 sm:gap-3 mx-auto group"
            >
              (+351) 914 394 752
              <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="border-t border-gray-200 pt-6 sm:pt-8">
            <h5 className="text-base sm:text-lg text-gray-500 mb-3 sm:mb-4">Email</h5>
            <button
              onClick={handleEmailClick}
              className="text-xl sm:text-2xl md:text-3xl font-light text-gray-900 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 sm:gap-3 mx-auto group break-all"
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
