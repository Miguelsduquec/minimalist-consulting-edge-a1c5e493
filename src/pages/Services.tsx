import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const Services = () => {
  const servicePackages = [
    {
      title: "Starter Package",
      description: "Perfect for small automation projects and getting started with Power Platform.",
      details: [
        "Assessment of current processes",
        "Single automated workflow implementation",
        "Basic Power Apps solution",
        "Documentation and training",
        "1-week delivery timeline"
      ],
      price: "€1,000",
      duration: "1 week"
    },
    {
      title: "Professional Package",
      description: "Comprehensive solution for medium-scale automation and integration needs.",
      details: [
        "Multiple workflow automation",
        "Custom Power Apps development",
        "Power BI dashboard creation",
        "Integration with existing systems",
        "Training and documentation"
      ],
      price: "€4,000",
      duration: "1 month"
    },
    {
      title: "Enterprise Package",
      description: "Complete automation strategy with AI integration and governance framework.",
      details: [
        "Comprehensive automation strategy",
        "Center of Excellence setup",
        "AI integration with AI Builder",
        "Governance framework implementation",
        "Ongoing support and optimization"
      ],
      price: "€12,000",
      duration: "3 months"
    }
  ];

  const services = [
    {
      title: "Power Platform Consulting",
      description: "End-to-end Power Platform solutions to streamline your business processes.",
      features: [
        "Power Automate: Automated workflows and process optimization",
        "Power Apps: Custom business applications",
        "Power BI: Interactive dashboards and analytics",
        "Power Virtual Agents: AI-powered chatbots"
      ]
    },
    {
      title: "Dynamics 365 Implementation",
      description: "Transform your customer relationships and business operations.",
      features: [
        "Sales & Customer Service optimization",
        "Business Central ERP implementation",
        "CRM customization and integration",
        "Data migration and training"
      ]
    },
    {
      title: "AI Integration Services",
      description: "Leverage artificial intelligence to enhance your business processes.",
      features: [
        "AI Builder implementation",
        "Form processing automation",
        "Predictive analytics solutions",
        "Document intelligence integration"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-36 pb-16 px-4 sm:px-6 sm:pt-40 lg:px-8 lg:pt-28 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Power Platform & Dynamics 365 Services
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Specialized consulting services for businesses with €10M+ revenue. 
            Expert automation solutions for Insurance, Finance, Healthcare, and Manufacturing sectors.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Get Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Service Packages */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Service Packages
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the package that best fits your automation needs and business goals
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {servicePackages.map((pkg, index) => (
              <Card key={index} className={`group hover:shadow-xl transition-all duration-300 hover:-translate-y-1 bg-white border-0 shadow-lg ${index === 1 ? 'ring-2 ring-blue-600' : ''}`}>
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {pkg.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 text-lg">
                    {pkg.description}
                  </CardDescription>
                  <div className="pt-4">
                    <span className="text-3xl font-bold text-blue-600">{pkg.price}</span>
                    <span className="text-gray-500 ml-2">/ {pkg.duration}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 mb-6">
                    {pkg.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-start text-gray-600">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                  <Button className={`w-full ${index === 1 ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-blue-100 hover:bg-blue-200 text-blue-700 border-blue-300'} transition-all`}>
                    Choose Package
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Specialized Consulting Areas
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Deep expertise in Microsoft technologies tailored to your industry
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service, index) => (
              <Card key={index} className="bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-gray-900">
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start text-gray-600 text-sm">
                        <div className="w-2 h-2 bg-blue-600 rounded-full mr-3 mt-2 flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
              Discuss Your Requirements
            </Button>
          </div>
        </div>
      </section>

      {/* Pricing Information */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
            Flexible Pricing Options
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto">
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Project-Based Engagements</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-blue-600 mb-4">Custom scoped</div>
                <p className="text-gray-600 mb-4">
                  Each project is quoted independently according to scope, delivery requirements, and complexity
                </p>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Flexible engagement structure</li>
                  <li>• Ideal for targeted initiatives</li>
                  <li>• Commercial terms defined case by case</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-gray-50 border-gray-200">
              <CardHeader>
                <CardTitle className="text-xl font-bold text-gray-900">Retainer Support</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-lg font-bold text-gray-900 mb-4">
                  Basic: €1,000/month<br/>
                  Premium: €2,500/month
                </div>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Defined support capacity included</li>
                  <li>• Priority response time</li>
                  <li>• Dedicated resources</li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Get Custom Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
