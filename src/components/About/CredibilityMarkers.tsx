
import React from 'react';

const CredibilityMarkers = () => {
  return (
    <div className="bg-white rounded-2xl p-4 sm:p-8 shadow-md">
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">Expertise & Credentials</h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8 text-center">
        <div>
          <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">7+</div>
          <p className="text-gray-600 text-xs sm:text-sm">Years Experience</p>
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">€1M+</div>
          <p className="text-gray-600 text-xs sm:text-sm">Client Revenue Range</p>
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">4</div>
          <p className="text-gray-600 text-xs sm:text-sm">Key Industries</p>
        </div>
        <div>
          <div className="text-xl sm:text-2xl font-bold text-blue-600 mb-1 sm:mb-2">Global</div>
          <p className="text-gray-600 text-xs sm:text-sm">Remote Capable</p>
        </div>
      </div>
    </div>
  );
};

export default CredibilityMarkers;
