
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';

const CTA = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-700">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
          Ready to Automate Your Business?
        </h2>
        <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
          Let's discuss how Power Platform can transform your operations.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 text-lg">
            <Calendar className="mr-2 h-5 w-5" />
            Schedule Free Call
          </Button>
          <Button variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-4 text-lg">
            View Examples
          </Button>
        </div>
        
        {/* Calendly Integration */}
        <div className="bg-white rounded-2xl p-8 shadow-xl max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Discuss Your Project</h3>
          <p className="text-gray-600 mb-6">Book a 30-minute consultation to explore how we can help your business</p>
          <div className="bg-gray-50 rounded-lg p-4">
            <iframe 
              src="https://calendly.com/polped/30min" 
              width="100%" 
              height="500" 
              frameBorder="0"
              title="Schedule a meeting with POLPED"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
