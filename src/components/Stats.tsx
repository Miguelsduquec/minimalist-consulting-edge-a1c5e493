
import React from 'react';

const Stats = () => {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "3", label: "Technology Platforms" },
    { value: "B2B", label: "Specialized Focus" },
    { value: "€10M+", label: "Client Revenue Range" }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Proven Expertise in Microsoft Technologies
          </h2>
          <p className="text-blue-100 text-lg">
            Specializing in Power Platform, Dynamics 365, and Azure integrations
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                {stat.value}
              </div>
              <div className="text-blue-100 text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
