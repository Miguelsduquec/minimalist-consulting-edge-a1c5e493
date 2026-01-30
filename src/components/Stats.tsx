import React from 'react';

const Stats = () => {
  const stats = [
    { value: "5+", label: "Years Experience" },
    { value: "10+", label: "Projects Delivered" },
    { value: "B2B", label: "Focus" },
    { value: "€1M+", label: "Client Revenue" }
  ];

  return (
    <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Proven Results
          </h2>
          <p className="text-blue-100 text-base sm:text-lg">
            Microsoft Power Platform specialist
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1 sm:mb-2">
                {stat.value}
              </div>
              <div className="text-blue-100 text-xs sm:text-sm md:text-base">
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
