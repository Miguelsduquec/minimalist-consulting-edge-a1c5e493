import React from 'react';

type GradientHeadlineProps = {
  lead: string;
  accent: string;
  className?: string;
};

const GradientHeadline = ({ lead, accent, className = '' }: GradientHeadlineProps) => {
  return (
    <h1
      className={`mb-4 text-3xl font-bold tracking-tight text-foreground sm:mb-6 sm:text-5xl lg:text-6xl ${className}`.trim()}
    >
      <span>{lead}</span>
      <br />
      <span className="text-gradient">{accent}</span>
    </h1>
  );
};

export default GradientHeadline;
