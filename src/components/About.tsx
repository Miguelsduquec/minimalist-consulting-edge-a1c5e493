import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Globe, Award } from 'lucide-react';

const About = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const certifications = [
    { code: "AZ-900", name: "Azure Fundamentals" },
    { code: "PL-900", name: "Power Platform Fundamentals" },
    { code: "PL-400", name: "Power Platform Developer" }
  ];

  const stats = [
    { value: "7+", label: "Years Experience" },
    { value: "€1M+", label: "Client Revenue Range" },
    { value: "4", label: "Key Industries" },
    { value: "Global", label: "Remote Capable" }
  ];

  return (
    <section id="about" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Meet Miguel Duque
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Hi, I'm Miguel — Electrical Engineer turned Automation Consultant. 
              With 7+ years in RPA, Power Platform, and Dynamics 365, I help businesses 
              cut manual work, improve operations, and stay competitive.
            </p>
            <p className="text-muted-foreground mb-8">
              I help organizations automate critical business processes, integrate complex systems, 
              and unlock real value from the Microsoft ecosystem — using Intelligent Automation, 
              Power Platform, and Dynamics 365.
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="h-5 w-5 text-primary" />
                <span>Based in Lisbon, Portugal</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Globe className="h-5 w-5 text-primary" />
                <span>Remote & On-site Worldwide</span>
              </div>
            </div>

            <Button 
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
              onClick={scrollToCalendly}
            >
              Work with Me
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Photo and Certifications */}
          <div className="flex flex-col items-center gap-8">
            {/* Photo */}
            <div className="relative">
              <div className="w-64 h-80 rounded-2xl overflow-hidden border-2 border-border shadow-2xl">
                <img 
                  src="/lovable-uploads/47debf34-84f3-4549-9bd2-b6087b41af77.png"
                  alt="Miguel Duque - Microsoft Dynamics 365 & Power Platform Consultant"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {/* Microsoft Partner Badge */}
              <div className="absolute -bottom-4 -right-4 bg-card rounded-lg shadow-lg p-3 border border-border flex items-center gap-2">
                <svg width="20" height="20" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="11" height="11" fill="#F25022"/>
                  <rect x="12" width="11" height="11" fill="#7FBA00"/>
                  <rect y="12" width="11" height="11" fill="#00A4EF"/>
                  <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                </svg>
                <span className="text-sm font-medium text-foreground">Microsoft Partner</span>
              </div>
            </div>

            {/* Certifications */}
            <div className="bg-card rounded-xl p-6 border border-border w-full max-w-sm">
              <div className="flex items-center gap-2 mb-4">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="font-semibold text-foreground">Microsoft Certified</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg">
                    <div>
                      <span className="text-sm font-medium text-primary">{cert.code}</span>
                      <p className="text-xs text-muted-foreground">{cert.name}</p>
                    </div>
                    <Award className="h-4 w-4 text-muted-foreground" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-card rounded-2xl p-8 border border-border">
          <h3 className="text-xl font-bold text-foreground mb-8 text-center">Expertise & Credentials</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index}>
                <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
