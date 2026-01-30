
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Flexible Engagement
          </h2>
        </div>

        <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-md max-w-4xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center mb-6 sm:mb-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Hourly Consulting</h4>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">€120+</p>
              <p className="text-gray-600 text-xs sm:text-sm">Per hour, project-based</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Monthly Retainer</h4>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">Quote</p>
              <p className="text-gray-600 text-xs sm:text-sm">Ongoing support & optimization</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-sm sm:text-base">Custom Solutions</h4>
              <p className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">Quote</p>
              <p className="text-gray-600 text-xs sm:text-sm">Tailored to your needs</p>
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
              onClick={scrollToCalendly}
            >
              Get a Quote Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
