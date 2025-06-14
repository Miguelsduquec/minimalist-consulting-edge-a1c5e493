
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
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Flexible Engagement
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Prices starting at €120 per hour or project-based, Get a quote now
          </p>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-md max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center mb-8">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Hourly Consulting</h4>
              <p className="text-2xl font-bold text-blue-600 mb-2">€120+</p>
              <p className="text-gray-600 text-sm">Per hour, project-based</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Monthly Retainer</h4>
              <p className="text-2xl font-bold text-blue-600 mb-2">€2,000+</p>
              <p className="text-gray-600 text-sm">Ongoing support & optimization</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Custom Solutions</h4>
              <p className="text-2xl font-bold text-blue-600 mb-2">Quote</p>
              <p className="text-gray-600 text-sm">Tailored to your needs</p>
            </div>
          </div>
          
          <div className="text-center">
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4"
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
