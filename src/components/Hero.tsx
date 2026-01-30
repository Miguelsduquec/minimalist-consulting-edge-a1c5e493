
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
    <section className="pt-20 sm:pt-24 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Content */}
          <div className="text-center lg:text-left order-2 lg:order-1">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6 leading-tight">
              Transform Your Business with
              <span className="text-blue-600 block">Microsoft Dynamics CRM & ERP</span>
            </h1>
            <p className="text-base sm:text-lg text-gray-700 mb-3 sm:mb-4 font-medium">
              Expert Implementation & Integration Services by Miguel Duque
            </p>
            <p className="text-lg sm:text-xl text-gray-600 mb-6 sm:mb-8 max-w-2xl lg:mx-0 mx-auto leading-relaxed">
              We specialize in Microsoft Dynamics 365 CRM and Business Central ERP implementations for mid-sized and enterprise companies worldwide. Streamline your sales, customer service, and financial operations with proven Microsoft solutions.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
                onClick={scrollToCalendly}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Get Free CRM/ERP Assessment
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="border-blue-600 text-blue-600 hover:bg-blue-50 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg w-full sm:w-auto"
                onClick={scrollToUseCases}
              >
                View Case Studies
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
          
          {/* Professional Photo */}
          <div className="flex justify-center order-1 lg:order-2">
            <div className="relative">
              <div className="w-48 h-60 sm:w-64 sm:h-80 rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center">
                <img 
                  src="/lovable-uploads/47debf34-84f3-4549-9bd2-b6087b41af77.png"
                  alt="Miguel Duque - Microsoft Dynamics CRM & ERP Consultant"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Floating credential badge */}
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 bg-white rounded-lg shadow-lg p-3 sm:p-4 border border-gray-200">
                <p className="text-xs sm:text-sm font-semibold text-gray-900">Microsoft Certified</p>
                <p className="text-xs text-gray-600">Dynamics 365 Expert</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
