
import React from 'react';
import PersonalIntro from './About/PersonalIntro';
import CertificationCard from './About/CertificationCard';
import ExperienceTimeline from './About/ExperienceTimeline';
import CredibilityMarkers from './About/CredibilityMarkers';

const About = () => {
  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="about" className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        {/* Personal Introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-10 sm:mb-16">
          <PersonalIntro onScheduleClick={scrollToCalendly} />
          <CertificationCard />
        </div>

        {/* Experience Timeline */}
        <ExperienceTimeline />

        {/* Credibility Markers */}
        <CredibilityMarkers />
      </div>
    </section>
  );
};

export default About;
