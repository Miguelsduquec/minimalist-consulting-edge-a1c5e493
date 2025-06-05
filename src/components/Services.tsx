
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Power Platform",
      description: "Automate workflows and create custom apps",
      features: ["Power Automate", "Power Apps", "Power BI"]
    },
    {
      title: "Dynamics 365",
      description: "Transform your business operations",
      features: ["Sales", "Customer Service", "Business Central"]
    },
    {
      title: "AI Integration",
      description: "Add intelligence to your processes",
      features: ["AI Builder", "Document Processing", "Chatbots"]
    },
    {
      title: "Center of Excellence",
      description: "Governance and best practices",
      features: ["Training", "Compliance", "Best Practices"]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            What I Do
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Microsoft Power Platform solutions for your business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {service.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 mb-6">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-gray-600">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Let's Talk About Your Project
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
