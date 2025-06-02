
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Strategic Planning",
      description: "Develop comprehensive strategies that align with your business goals and market opportunities.",
      features: ["Market Analysis", "Competitive Intelligence", "Growth Roadmaps", "Risk Assessment"]
    },
    {
      title: "Digital Transformation",
      description: "Modernize your operations with cutting-edge technology solutions and digital workflows.",
      features: ["Process Automation", "Cloud Migration", "Data Analytics", "Tech Stack Optimization"]
    },
    {
      title: "Operational Excellence",
      description: "Streamline processes, reduce costs, and improve efficiency across your organization.",
      features: ["Process Optimization", "Quality Management", "Supply Chain", "Performance Metrics"]
    },
    {
      title: "Change Management",
      description: "Guide your team through organizational changes with structured methodologies.",
      features: ["Leadership Coaching", "Team Training", "Communication Strategy", "Culture Development"]
    }
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Consulting Services
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive solutions tailored to your business needs and industry challenges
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
            Schedule a Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;
