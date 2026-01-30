import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Shield, Wrench } from 'lucide-react';

const UseCases = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cases = [
    {
      icon: Shield,
      client: "Insurance Company",
      industry: "Insurance",
      problem: "Manual claim approvals taking weeks",
      solution: "Power Automate workflows + Dataverse",
      outcome: "-30% processing time",
      stack: ["Power Automate", "Dataverse", "Power Apps"]
    },
    {
      icon: TrendingUp,
      client: "Healthcare Provider", 
      industry: "Healthcare",
      problem: "Scattered patient records across systems",
      solution: "AI + Azure + Power Apps",
      outcome: "100% centralized data access",
      stack: ["Power Apps", "Dataverse", "Power BI"]
    },
    {
      icon: Wrench,
      client: "Manufacturing Firm",
      industry: "Manufacturing", 
      problem: "Delayed maintenance logging",
      solution: "Dynamics 365 + Power BI dashboard",
      outcome: "+40% on-time maintenance",
      stack: ["Dynamics 365", "Power BI", "AI Builder"]
    }
  ];

  return (
    <section id="use-cases" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-16">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4">
            Real-World Impact
          </h2>
          <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto">
            See how Power Platform solutions have transformed operations for businesses like yours
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-8 sm:mb-12">
          {cases.map((useCase, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-lg">
              <CardHeader className="p-4 sm:p-6">
                <div className="flex items-center mb-3 sm:mb-4">
                  <div className="p-2 sm:p-3 bg-blue-100 rounded-lg mr-3 sm:mr-4">
                    <useCase.icon className="h-5 w-5 sm:h-6 sm:w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-base sm:text-lg font-bold text-gray-900">
                      {useCase.client}
                    </CardTitle>
                    <p className="text-xs sm:text-sm text-blue-600 font-medium">{useCase.industry}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 sm:p-6 pt-0 sm:pt-0">
                <div className="space-y-3 sm:space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-xs sm:text-sm mb-1">Problem</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">{useCase.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-xs sm:text-sm mb-1">Solution</h4>
                    <p className="text-gray-600 text-xs sm:text-sm">{useCase.solution}</p>
                  </div>
                  <div className="bg-green-50 p-2 sm:p-3 rounded-lg">
                    <h4 className="font-semibold text-green-800 text-xs sm:text-sm mb-1">Outcome</h4>
                    <p className="text-green-700 font-bold text-sm sm:text-base">{useCase.outcome}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-xs sm:text-sm mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {useCase.stack.map((tech, techIndex) => (
                        <span key={techIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button 
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-3 sm:py-4 w-full sm:w-auto"
            onClick={scrollToCalendly}
          >
            Start a Similar Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
