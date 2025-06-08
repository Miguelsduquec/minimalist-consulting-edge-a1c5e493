
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Check } from 'lucide-react';

const Services = () => {
  const packages = [
    {
      title: "Starter",
      price: "€2,500",
      duration: "2 weeks",
      description: "Perfect for single process automation",
      features: [
        "Process assessment & design",
        "Single Power Automate workflow",
        "Basic Power Apps solution", 
        "Documentation & training",
        "2 weeks support"
      ],
      recommended: false
    },
    {
      title: "Professional", 
      price: "€7,500",
      duration: "1 month",
      description: "Comprehensive automation solution",
      features: [
        "Multiple workflow automation",
        "Custom Power Apps development",
        "Power BI dashboard creation",
        "System integrations",
        "Training & handover"
      ],
      recommended: true
    },
    {
      title: "Enterprise",
      price: "€15,000+",
      duration: "3 months",
      description: "Complete digital transformation",
      features: [
        "Center of Excellence setup",
        "AI integration with AI Builder",
        "Governance framework",
        "Advanced analytics",
        "Ongoing optimization"
      ],
      recommended: false
    }
  ];

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Service Packages
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose the right automation solution for your business needs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {packages.map((pkg, index) => (
            <Card key={index} className={`relative group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-lg ${pkg.recommended ? 'ring-2 ring-blue-600' : ''}`}>
              {pkg.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-gray-900">
                  {pkg.title}
                </CardTitle>
                <CardDescription className="text-gray-600">
                  {pkg.description}
                </CardDescription>
                <div className="pt-4">
                  <span className="text-3xl font-bold text-blue-600">{pkg.price}</span>
                  <span className="text-gray-500 ml-2">/ {pkg.duration}</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start">
                      <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${pkg.recommended ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'variant="outline" border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white'} transition-all`}>
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Options */}
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Flexible Engagement</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Hourly Consulting</h4>
              <p className="text-2xl font-bold text-blue-600 mb-2">€85-120</p>
              <p className="text-gray-600 text-sm">Per hour, project-based</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Monthly Retainer</h4>
              <p className="text-2xl font-bold text-blue-600 mb-2">€2,000+</p>
              <p className="text-gray-600 text-sm">Ongoing support & optimization</p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Custom Solutions</h4>
              <p className="text-2xl font-bold text-blue-600 mb-2">Quote</p>
              <p className="text-gray-600 text-sm">Tailored to your needs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
