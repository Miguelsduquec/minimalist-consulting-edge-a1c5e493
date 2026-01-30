
import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const ExperienceTimeline = () => {
  const timeline = [
    {
      period: "2017-2019",
      title: "Telecommunications Engineer",
      location: "Germany",
      description: "Enterprise communications and infrastructure experience"
    },
    {
      period: "2019-2021", 
      title: "RPA Developer",
      location: "UiPath and Power Automate Desktop",
      description: "Process automation and workflow optimization specialist"
    },
    {
      period: "2021-Present",
      title: "Power Platform and Dynamics 365 consultant",
      location: "Microsoft Technologies",
      description: "Leading automation projects and Center of Excellence implementations"
    }
  ];

  return (
    <div className="mb-10 sm:mb-16">
      <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">Professional Journey</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
        {timeline.map((item, index) => (
          <Card key={index} className="relative bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardContent className="p-4 sm:p-6">
              <div className="text-blue-600 font-semibold text-xs sm:text-sm mb-1 sm:mb-2">{item.period}</div>
              <h4 className="text-base sm:text-lg font-bold text-gray-900 mb-1 sm:mb-2">{item.title}</h4>
              <p className="text-blue-700 text-xs sm:text-sm mb-2 sm:mb-3">{item.location}</p>
              <p className="text-gray-600 text-xs sm:text-sm">{item.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;
