
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, TrendingUp, Shield, Wrench } from 'lucide-react';

const UseCases = () => {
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
      solution: "Unified Dataverse + Custom Power Apps",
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
    <section id="use-cases" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Real-World Impact
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            See how Power Platform solutions have transformed operations for businesses like yours
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {cases.map((useCase, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-lg">
              <CardHeader>
                <div className="flex items-center mb-4">
                  <div className="p-3 bg-blue-100 rounded-lg mr-4">
                    <useCase.icon className="h-6 w-6 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-lg font-bold text-gray-900">
                      {useCase.client}
                    </CardTitle>
                    <p className="text-sm text-blue-600 font-medium">{useCase.industry}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Problem</h4>
                    <p className="text-gray-600 text-sm">{useCase.problem}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">Solution</h4>
                    <p className="text-gray-600 text-sm">{useCase.solution}</p>
                  </div>
                  <div className="bg-green-50 p-3 rounded-lg">
                    <h4 className="font-semibold text-green-800 text-sm mb-1">Outcome</h4>
                    <p className="text-green-700 font-bold">{useCase.outcome}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-2">Tech Stack</h4>
                    <div className="flex flex-wrap gap-2">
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
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4">
              See More Case Studies
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
              Start a Similar Project
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
