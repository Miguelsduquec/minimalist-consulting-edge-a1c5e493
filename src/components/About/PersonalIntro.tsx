
import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, MapPin, Clock } from 'lucide-react';

interface PersonalIntroProps {
  onScheduleClick: () => void;
}

const PersonalIntro = ({ onScheduleClick }: PersonalIntroProps) => {
  return (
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
            <span>Based in Lisbon, Portugal</span>
          </div>
          <div className="flex items-center text-gray-700">
            <Clock className="h-5 w-5 text-blue-600 mr-2" />
            <span>Remote & On-site Worldwide</span>
          </div>
        </div>
      </div>
      <Button 
        className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4"
        onClick={onScheduleClick}
      >
        Work with Me
        <ArrowRight className="ml-2 h-5 w-5" />
      </Button>
    </div>
  );
};

export default PersonalIntro;
