
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Miguel's Power Platform Consulting</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Empowering businesses through Microsoft Power Platform and Dynamics 365 automation solutions. 
              Specializing in B2B consulting for Insurance, Finance, Healthcare, and Manufacturing.
            </p>
            <div className="flex space-x-4">
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
              <div className="w-8 h-8 bg-gray-700 rounded"></div>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-white transition-colors">Power Platform</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dynamics 365</a></li>
              <li><a href="#" className="hover:text-white transition-colors">AI Integration</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Center of Excellence</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>miguel@powerplatformconsulting.com</li>
              <li>+351 XXX XXX XXX</li>
              <li>Portugal & EU</li>
              <li>Remote & On-site</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Miguel's Power Platform Consulting. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
