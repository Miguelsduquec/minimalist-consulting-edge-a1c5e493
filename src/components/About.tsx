import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, MapPin, Clock, Award, Phone, Mail } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const About = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handlePhoneClick = () => {
    window.open('https://wa.me/351914394752', '_blank');
  };

  const handleEmailClick = () => {
    window.open('mailto:info@polped.com', '_blank');
  };

  const timeline = [
    {
      period: "2017-2019",
      title: "Telecommunications Engineer",
      location: "Germany",
      description: "Enterprise communications and infrastructure experience"
    },
    {
      period: "2019-2021", 
      title: "RPA Developer",
      location: "UiPath Platform",
      description: "Process automation and workflow optimization specialist"
    },
    {
      period: "2021-Present",
      title: "Power Platform Consultant",
      location: "Microsoft Technologies",
      description: "Leading automation projects and Center of Excellence implementations"
    }
  ];

  const certifications = [
    {
      code: "AZ-900",
      name: "Azure Fundamentals",
      color: "bg-blue-600"
    },
    {
      code: "PL-900", 
      name: "Power Platform Fundamentals",
      color: "bg-purple-600"
    },
    {
      code: "PL-400",
      name: "Power Platform Developer",
      color: "bg-green-600"
    }
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Personal Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Meet Miguel Duque
            </h2>
            <div className="prose prose-lg text-gray-600">
              <p className="mb-6">
                Hi, I'm Miguel — Electrical Engineer turned Automation Consultant. 
                With 7+ years in RPA, Power Platform, and Dynamics 365, I help businesses 
                cut manual work, improve operations, and stay competitive.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="flex items-center text-gray-700">
                  <MapPin className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Portugal & EU</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Clock className="h-5 w-5 text-blue-600 mr-2" />
                  <span>Remote & On-site</span>
                </div>
              </div>
            </div>
            <Button 
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4"
              onClick={scrollToCalendly}
            >
              Work with Me
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          {/* Microsoft Certifications */}
          <div className="flex justify-center">
            <div className="w-64 h-80 bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-lg flex flex-col items-center justify-center p-4">
              <div className="text-center mb-3">
                <Award className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <h3 className="text-base font-bold text-gray-900 mb-1">Microsoft Certified</h3>
                <p className="text-gray-600 text-xs">Azure & Power Platform Expert</p>
              </div>
              
              <div className="space-y-2 w-full">
                {certifications.map((cert, index) => (
                  <div key={index} className="bg-white rounded-lg p-2 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className={`inline-flex items-center px-2 py-0.5 rounded-full text-white text-xs font-medium ${cert.color} mb-1`}>
                          {cert.code}
                        </div>
                        <p className="text-gray-700 text-xs font-medium">{cert.name}</p>
                      </div>
                      <Award className="w-3 h-3 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Experience Timeline */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Professional Journey</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {timeline.map((item, index) => (
              <Card key={index} className="relative bg-white border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="text-blue-600 font-semibold text-sm mb-2">{item.period}</div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h4>
                  <p className="text-blue-700 text-sm mb-3">{item.location}</p>
                  <p className="text-gray-600 text-sm">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Credibility Markers */}
        <div className="bg-white rounded-2xl p-8 shadow-md mb-16">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Expertise & Credentials</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-2">7+</div>
              <p className="text-gray-600 text-sm">Years Experience</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-2">€1M+</div>
              <p className="text-gray-600 text-sm">Client Revenue Range</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-2">4</div>
              <p className="text-gray-600 text-sm">Key Industries</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-600 text-sm">Remote Capable</p>
            </div>
          </div>
        </div>

        {/* Contact Information Section */}
        <div className="bg-gray-900 rounded-2xl p-12 text-center text-white">
          <h3 className="text-lg text-gray-400 mb-4">Office</h3>
          <div className="mb-8">
            <h4 className="text-3xl md:text-4xl font-light text-white mb-2">Rua Augusta 270</h4>
            <p className="text-xl text-gray-300">Lisbon, Portugal</p>
          </div>
          
          <div className="border-t border-gray-700 pt-8 mb-8">
            <h5 className="text-lg text-gray-400 mb-4">Phone</h5>
            <button
              onClick={handlePhoneClick}
              className="text-2xl md:text-3xl font-light text-white hover:text-blue-400 transition-colors flex items-center justify-center gap-3 mx-auto group"
            >
              (+351) 961 324 694
              <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="border-t border-gray-700 pt-8">
            <h5 className="text-lg text-gray-400 mb-4">Email</h5>
            <button
              onClick={handleEmailClick}
              className="text-2xl md:text-3xl font-light text-white hover:text-blue-400 transition-colors flex items-center justify-center gap-3 mx-auto group"
            >
              info@polped.com
              <ArrowRight className="w-6 h-6 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
