
import React from 'react';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-bold mb-4">POLPED</h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-white mb-1">Email</h4>
                <p className="text-gray-300">info@polped.com</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1">Phone</h4>
                <p className="text-gray-300">+351 914 394 752</p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 text-sm text-gray-400 mt-4">
              <span>Portugal</span> • 
              <span>EU Remote</span> • 
              <span>Microsoft Solutions</span> • 
              <span>AI Builder</span> • 
              <span>RPA Expert</span>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button 
                  onClick={() => scrollToSection('#about')} 
                  className="hover:text-white transition-colors text-left"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#use-cases')} 
                  className="hover:text-white transition-colors text-left"
                >
                  Use Cases
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#services')} 
                  className="hover:text-white transition-colors text-left"
                >
                  Services
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Power Platform</li>
              <li>Dynamics 365</li>
              <li>AI Integration</li>
              <li>Automation</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              &copy; 2024 POLPED. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy" className="text-gray-400 hover:text-white text-sm transition-colors">Privacy</a>
              <a href="/terms" className="text-gray-400 hover:text-white text-sm transition-colors">Terms</a>
              <button 
                onClick={() => scrollToSection('#about')} 
                className="text-gray-400 hover:text-white text-sm transition-colors"
              >
                About
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
