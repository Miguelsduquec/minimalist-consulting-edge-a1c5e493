
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Power Platform Consulting",
      description: "Comprehensive Microsoft Power Platform solutions to automate and optimize your business processes.",
      features: ["Power Automate Workflows", "Custom Power Apps", "Power BI Dashboards", "Power Virtual Agents"]
    },
    {
      title: "Dynamics 365 Consulting",
      description: "Transform your customer relationships and business operations with tailored Dynamics 365 solutions.",
      features: ["Sales & Customer Service", "Business Central ERP", "CRM Optimization", "Process Automation"]
    },
    {
      title: "AI Integration",
      description: "Leverage AI Builder and Azure services to incorporate intelligent capabilities into your workflows.",
      features: ["Form Processing", "Predictive Analytics", "AI-Powered Chatbots", "Document Intelligence"]
    },
    {
      title: "Center of Excellence (CoE)",
      description: "Establish governance frameworks and best practices for sustainable Power Platform adoption.",
      features: ["Governance Framework", "Best Practices", "Training Programs", "Compliance Management"]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Specialized Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Expert Power Platform and Dynamics 365 consulting tailored to your industry needs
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
                <Button variant="outline" className="w-full group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                  Learn More
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Schedule a Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
