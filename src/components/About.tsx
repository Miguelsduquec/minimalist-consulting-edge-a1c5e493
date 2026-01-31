import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Globe, Award } from "lucide-react";

const About = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector("#calendly");
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  const certifications = [
    { code: "AZ-900", name: "Azure Fundamentals" },
    { code: "PL-900", name: "Power Platform Fundamentals" },
    { code: "PL-400", name: "Power Platform Developer" },
  ];

  return (
    <section
      id="about"
      className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 bg-secondary/20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* LEFT — Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              Meet Miguel Duque
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Hi, I'm Miguel — Electrical Engineer turned Automation Consultant.
              With 7+ years in RPA, Power Platform, and Dynamics 365, I help
              businesses cut manual work, improve operations, and stay
              competitive.
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              I help organizations automate critical business processes,
              integrate complex systems, and unlock real value from the
              Microsoft ecosystem — using Intelligent Automation, Power
              Platform, and Dynamics 365.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                <span>Based in Lisbon, Portugal</span>
              </div>
              <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                <span>Remote & On-site Worldwide</span>
              </div>
            </div>

            <Button
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-sm sm:text-base px-4 sm:px-6 py-2 sm:py-2.5 leading-tight"
              onClick={scrollToCalendly}
            >
              <span className="whitespace-nowrap">Work with Me</span>
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            </Button>
          </div>

          {/* RIGHT — Photo + Badge + Certifications */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 lg:gap-4">
            {/* Photo + Partner badge */}
            <div className="relative w-full max-w-[220px] sm:max-w-[260px] lg:max-w-[240px] flex-shrink-0">
              <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border-2 border-border shadow-2xl">
                <img
                  src="/lovable-uploads/47debf34-84f3-4549-9bd2-b6087b41af77.png"
                  alt="Miguel Duque - Microsoft Dynamics 365 & Power Platform Consultant"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Microsoft Partner Badge — overlay, same width as photo */}
              <div className="absolute bottom-3 left-0 w-full px-3">
                <div className="bg-card/95 backdrop-blur-sm rounded-full shadow-lg border border-border py-2.5 sm:py-3">
                  <div className="flex items-center justify-center gap-2">
                    <svg
                      width="18"
                      height="18"
                      className="sm:w-5 sm:h-5 flex-shrink-0"
                      viewBox="0 0 23 23"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect width="11" height="11" fill="#F25022" />
                      <rect x="12" width="11" height="11" fill="#7FBA00" />
                      <rect y="12" width="11" height="11" fill="#00A4EF" />
                      <rect x="12" y="12" width="11" height="11" fill="#FFB900" />
                    </svg>

                    <span className="text-sm sm:text-base font-semibold text-foreground">
                      Microsoft Partner
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Certifications — aligned right of photo, nudged left */}
            <div className="bg-card rounded-xl p-4 sm:p-6 border border-border w-full max-w-sm lg:max-w-[420px] lg:-ml-2">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <h3 className="text-sm sm:text-base font-semibold text-foreground">
                  Microsoft Certified
                </h3>
              </div>

              <div className="space-y-2 sm:space-y-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-2.5 sm:p-3 bg-secondary/50 rounded-lg"
                  >
                    <div>
                      <span className="text-xs sm:text-sm font-medium text-primary">
                        {cert.code}
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {cert.name}
                      </p>
                    </div>
                    <Award className="h-3 w-3 sm:h-4 sm:w-4 text-muted-foreground flex-shrink-0" />
                  </div>
                ))}
              </div>
            </div>
          </div>
          {/* END right column */}
        </div>
      </div>
    </section>
  );
};

export default About;
