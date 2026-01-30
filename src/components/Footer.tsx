
import React from 'react';

const Footer = () => {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <div className="col-span-1">
            <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4">POLPED</h3>
            <p className="text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">Microsoft Dynamics 365 CRM & ERP Implementation Services Worldwide</p>
            <div className="space-y-2 sm:space-y-3">
              <div>
                <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Email</h4>
                <p className="text-gray-300 text-sm sm:text-base">info@polped.com</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Phone</h4>
                <p className="text-gray-300 text-sm sm:text-base">+351 914 394 752</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-1 text-sm sm:text-base">Location</h4>
                <p className="text-gray-300 text-sm sm:text-base">Based in Lisbon, Portugal • Serving Clients Worldwide</p>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4">Navigation</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <button 
                  onClick={() => scrollToSection('#about')} 
                  className="hover:text-white transition-colors text-left text-sm sm:text-base py-1"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#use-cases')} 
                  className="hover:text-white transition-colors text-left text-sm sm:text-base py-1"
                >
                  Use Cases
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#services')} 
                  className="hover:text-white transition-colors text-left text-sm sm:text-base py-1"
                >
                  Services
                </button>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-6 sm:pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-xs sm:text-sm">
              &copy; 2025 POLPED. All rights reserved.
            </p>
            <div className="flex space-x-4 sm:space-x-6">
              <a href="/privacy" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors py-1">Privacy</a>
              <a href="/terms" className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors py-1">Terms</a>
              <button 
                onClick={() => scrollToSection('#about')} 
                className="text-gray-400 hover:text-white text-xs sm:text-sm transition-colors py-1"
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
