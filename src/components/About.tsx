
import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

const About = () => {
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
            <Button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4">
              Work with Me
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          {/* Professional Photo */}
          <div className="flex justify-center">
            <div className="w-80 h-80 bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl shadow-lg flex items-center justify-center">
              <div className="text-center text-gray-600">
                <div className="w-20 h-20 bg-gray-400 rounded-full mx-auto mb-3"></div>
                <p className="font-medium">Miguel Duque</p>
                <p className="text-sm">Professional Portrait</p>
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
        <div className="bg-white rounded-2xl p-8 shadow-md">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Expertise & Credentials</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-2">7+</div>
              <p className="text-gray-600 text-sm">Years Experience</p>
            </div>
            <div>
              <div className="text-2xl font-bold text-blue-600 mb-2">€10M+</div>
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
      </div>
    </section>
  );
};

export default About;
