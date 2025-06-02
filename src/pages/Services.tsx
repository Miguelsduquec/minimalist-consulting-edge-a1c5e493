
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      title: "Strategic Planning & Advisory",
      description: "Comprehensive strategic planning services to position your business for long-term success.",
      details: [
        "Market analysis and competitive intelligence",
        "Business model optimization",
        "Growth strategy development",
        "Risk assessment and mitigation",
        "Strategic roadmap creation"
      ],
      price: "Starting at $5,000"
    },
    {
      title: "Digital Transformation",
      description: "Modernize your operations with cutting-edge technology solutions and digital workflows.",
      details: [
        "Digital strategy development",
        "Process automation implementation",
        "Cloud migration services",
        "Data analytics and insights",
        "Technology stack optimization"
      ],
      price: "Starting at $10,000"
    },
    {
      title: "Operational Excellence",
      description: "Streamline processes, reduce costs, and improve efficiency across your organization.",
      details: [
        "Process optimization and reengineering",
        "Quality management systems",
        "Supply chain optimization",
        "Performance measurement frameworks",
        "Lean methodology implementation"
      ],
      price: "Starting at $7,500"
    },
    {
      title: "Change Management",
      description: "Guide your organization through transformational changes with proven methodologies.",
      details: [
        "Change readiness assessment",
        "Leadership coaching and development",
        "Employee training programs",
        "Communication strategy",
        "Culture transformation"
      ],
      price: "Starting at $6,000"
    },
    {
      title: "Management Consulting",
      description: "Executive-level consulting to address complex business challenges and opportunities.",
      details: [
        "Executive coaching",
        "Board advisory services",
        "Merger and acquisition support",
        "Crisis management",
        "Performance improvement"
      ],
      price: "Starting at $15,000"
    },
    {
      title: "Industry-Specific Solutions",
      description: "Specialized consulting services tailored to your industry's unique challenges.",
      details: [
        "Healthcare optimization",
        "Financial services compliance",
        "Manufacturing efficiency",
        "Retail digital transformation",
        "Technology sector scaling"
      ],
      price: "Custom pricing"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our Consulting Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Comprehensive business solutions designed to drive growth, efficiency, 
            and sustainable success for your organization.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Schedule Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {services.map((service, index) => (
              <Card key={index} className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-lg">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {service.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-semibold text-blue-600">{service.price}</span>
                    <Button variant="outline" className="group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all">
                      Learn More
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach that ensures successful outcomes for every project
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {[
              { step: "01", title: "Discovery", description: "Understand your challenges and objectives" },
              { step: "02", title: "Strategy", description: "Develop customized solutions and roadmaps" },
              { step: "03", title: "Implementation", description: "Execute the plan with your team" },
              { step: "04", title: "Optimization", description: "Monitor, measure, and refine results" }
            ].map((phase, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-4">{phase.step}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{phase.title}</h3>
                <p className="text-gray-600">{phase.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
              Start Your Project Today
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
