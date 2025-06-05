
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Automate Your Business with
            <span className="text-blue-600 block">Power Platform</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Expert Microsoft Power Platform consulting to streamline your processes and boost efficiency.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
              Schedule Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 mb-8">Microsoft Power Platform Specialist</p>
          <div className="flex justify-center items-center space-x-8 opacity-60">
            <div className="h-8 w-24 bg-gray-300 rounded flex items-center justify-center text-xs text-gray-600">
              Microsoft
            </div>
            <div className="h-8 w-24 bg-gray-300 rounded flex items-center justify-center text-xs text-gray-600">
              Power Platform
            </div>
            <div className="h-8 w-24 bg-gray-300 rounded flex items-center justify-center text-xs text-gray-600">
              Dynamics 365
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
