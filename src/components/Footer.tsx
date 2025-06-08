
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Miguel's Power Platform Consulting</h3>
            <p className="text-gray-300 mb-4 max-w-md">
              Microsoft certified Power Platform consultant helping businesses automate processes 
              and boost performance with Dynamics 365 and AI solutions.
            </p>
            <div className="flex flex-wrap gap-2 text-sm text-gray-400">
              <span>Portugal</span> • 
              <span>EU Remote</span> • 
              <span>Microsoft Solutions</span> • 
              <span>AI Builder</span> • 
              <span>RPA Expert</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="/services" className="hover:text-white transition-colors">Power Platform</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">Dynamics 365</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">AI Integration</a></li>
              <li><a href="/services" className="hover:text-white transition-colors">Automation</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-300">
              <li>miguel@powerplatform.expert</li>
              <li>Portugal & EU</li>
              <li>Remote & On-site</li>
              <li><a href="/contact" className="hover:text-white transition-colors">Schedule Call</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 Miguel's Power Platform Consulting. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms</a>
              <a href="/about" className="text-gray-400 hover:text-white text-sm transition-colors">About</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
