import React from 'react';

type GradientHeadlineProps = {
  lead: string;
  accent: string;
  className?: string;
};

const GradientHeadline = ({ lead, accent, className = '' }: GradientHeadlineProps) => {
  return (
    <h1
      className={`mx-auto mb-4 max-w-[10.5ch] px-1 text-[clamp(2.45rem,10vw,4.5rem)] font-bold leading-[0.98] tracking-tight min-[390px]:max-w-[11ch] sm:mb-6 sm:max-w-none sm:px-2 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl ${className}`.trim()}
    >
      <span>{lead}</span>
      <br />
      <span className="text-gradient">{accent}</span>
    </h1>
  );
};

export default GradientHeadline;
