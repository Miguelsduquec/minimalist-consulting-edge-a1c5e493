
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

  const scrollToUseCases = () => {
    const element = document.querySelector('#use-cases');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
              Automate Your Business with
              <span className="text-blue-600 block">Microsoft Power Platform</span>
            </h1>
            <p className="text-lg text-gray-700 mb-4 font-medium">
              Led by Miguel Duque, Microsoft Certified Expert & Founder of POLPED
            </p>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl lg:mx-0 mx-auto leading-relaxed">
              We help mid-sized and enterprise companies streamline operations through Power Platform and Dynamics 365 solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg"
                onClick={scrollToCalendly}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Free Consultation
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg"
                onClick={scrollToUseCases}
              >
                See Use Cases
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Professional Photo */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              <div className="w-64 h-80 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-2xl flex items-center justify-center">
                <div className="text-center text-gray-600">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <p className="font-medium">Miguel Duque</p>
                  <p className="text-sm">Founder of POLPED</p>
                </div>
              </div>
              {/* Floating credential badge */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
                <p className="text-sm font-semibold text-gray-900">Microsoft Certified</p>
                <p className="text-xs text-gray-600">Power Platform Expert</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
