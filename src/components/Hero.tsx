
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Hero = () => {
  return (
    <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 leading-tight">
            Empower Your Business with
            <span className="text-blue-600 block">Power Platform & Dynamics 365</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Expert consulting services to automate processes, integrate AI solutions, and enhance 
            efficiency through Microsoft Power Platform and Dynamics 365. Transform your business 
            operations with tailored automation solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg">
              Start Your Automation Journey
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg">
              View Service Packages
            </Button>
          </div>
        </div>
        
        {/* Trust Indicators */}
        <div className="mt-16 text-center">
          <p className="text-sm text-gray-500 mb-8">Specialized in Insurance, Finance, Healthcare & Manufacturing</p>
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
            <div className="h-8 w-24 bg-gray-300 rounded flex items-center justify-center text-xs text-gray-600">
              Azure
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
