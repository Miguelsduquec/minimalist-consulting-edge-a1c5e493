
import React from 'react';

const CTA = () => {
  return (
    <section id="calendly" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-4xl mx-auto">
        {/* Calendly Integration */}
        <div className="bg-white rounded-2xl p-8 shadow-xl">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-center">
            Schedule Your Free Consultation
          </h2>
          <p className="text-gray-600 mb-6 text-center text-lg">
            Book a 30-minute consultation to explore how we can help automate your business
          </p>
          <div className="bg-gray-50 rounded-lg p-4">
            <div 
              className="calendly-inline-widget" 
              data-url="https://calendly.com/miguel-duquec/30min"
              style={{ minWidth: '320px', height: '700px' }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
