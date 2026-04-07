
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

const About = () => {
  const expertise = [
    {
      area: "Telecommunications",
      duration: "2 years in Germany",
      description: "Strong foundation in enterprise communications"
    },
    {
      area: "RPA Development", 
      duration: "2 years with UiPath",
      description: "Process automation and workflow optimization"
    },
    {
      area: "Power Platform",
      duration: "3 years specialization",
      description: "Microsoft Power Platform and Azure services expert"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-36 pb-16 px-4 sm:px-6 sm:pt-40 lg:px-8 lg:pt-28 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            About Miguel
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Electrical Engineer with specialized expertise in Microsoft Power Platform, 
            Dynamics 365, and AI integration. Passionate about automating business processes 
            and empowering organizations through technology.
          </p>
          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Schedule a Meeting
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Background & Vision */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Vision & Mission
              </h2>
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Vision</h3>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  To empower businesses by automating processes and integrating AI solutions, 
                  enhancing efficiency and innovation across all sectors.
                </p>
              </div>
              <div className="mb-8">
                <h3 className="text-xl font-semibold text-blue-600 mb-4">Mission</h3>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  To provide expert consulting services in Power Platform and Dynamics 365, 
                  delivering tailored automation and AI integration solutions to B2B clients 
                  with revenues exceeding €10 million.
                </p>
              </div>
              <Button variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50">
                View My Services
              </Button>
            </div>
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
              <p className="text-gray-600">Professional Profile Image</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Professional Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A proven track record in automation, development, and Microsoft technologies
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {expertise.map((item, index) => (
              <Card key={index} className="text-center bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.area}</h3>
                  <p className="text-blue-600 font-medium mb-4">{item.duration}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
              Start Your Project
            </Button>
          </div>
        </div>
      </section>

      {/* Skills & Technologies */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12">
            Technical Expertise
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Power Platform</h3>
              <p className="text-gray-600 text-sm">
                Power Automate, Power Apps, Power BI, Power Virtual Agents
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Dynamics 365</h3>
              <p className="text-gray-600 text-sm">
                Sales, Customer Service, Business Central
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Azure Services</h3>
              <p className="text-gray-600 text-sm">
                Logic Apps, Azure Functions, AI Builder
              </p>
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Development</h3>
              <p className="text-gray-600 text-sm">
                JavaScript, React, Web Development
              </p>
            </div>
          </div>

          <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
            Discuss Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default About;
