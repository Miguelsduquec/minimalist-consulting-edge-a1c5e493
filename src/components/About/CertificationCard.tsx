
import React from 'react';
import { Award } from 'lucide-react';

const CertificationCard = () => {
  const certifications = [
    {
      code: "AZ-900",
      name: "Azure Fundamentals",
      color: "bg-blue-600"
    },
    {
      code: "PL-900", 
      name: "Power Platform Fundamentals",
      color: "bg-purple-600"
    },
    {
      code: "PL-400",
      name: "Power Platform Developer",
      color: "bg-green-600"
    }
  ];

  return (
    <div className="flex justify-center">
      <div className="w-64 h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg flex flex-col items-center justify-center p-4">
        <div className="text-center mb-3">
          <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <h3 className="text-base font-bold text-gray-900 mb-1">Microsoft Certified</h3>
          <p className="text-gray-600 text-xs">Azure & Power Platform Expert</p>
        </div>
        
        <div className="space-y-2 w-full">
          {certifications.map((cert, index) => (
            <div key={index} className="bg-white rounded-lg p-2 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-white text-xs font-medium ${cert.color} mb-1`}>
                    {cert.code}
                  </div>
                  <p className="text-gray-700 text-xs font-medium">{cert.name}</p>
                </div>
                <Award className="w-3 h-3 text-gray-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CertificationCard;
