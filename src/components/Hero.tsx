import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import { scrollToContactSection } from '@/utils/contact';

const Hero = () => {
  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative isolate flex min-h-[100svh] items-start justify-center overflow-hidden bg-gradient-hero px-3 pb-10 pt-[11.75rem] min-[390px]:px-4 min-[390px]:pt-[12.5rem] min-[430px]:pt-[13rem] sm:px-6 sm:pb-12 sm:pt-[13.5rem] lg:items-center lg:px-8 lg:pt-24">
      <div className="absolute left-[-6rem] top-16 size-72 rounded-full bg-primary/12 blur-3xl" />
      <div className="absolute bottom-[-8rem] right-[-5rem] size-80 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/50" />

      <div
        className="absolute inset-0 opacity-[0.14]"
        style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, hsl(var(--muted-foreground)) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }}
      />

      <div className="relative z-10 mx-auto w-full max-w-[26rem] px-1 text-center min-[390px]:max-w-[27rem] min-[430px]:max-w-[29rem] sm:max-w-5xl sm:px-4">
        <div className="surface-panel mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full px-3 py-2 sm:mb-8 sm:gap-2 sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-1">
            <svg width="16" height="16" className="sm:w-5 sm:h-5" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="11" height="11" fill="#F25022"/>
              <rect x="12" width="11" height="11" fill="#7FBA00"/>
              <rect y="12" width="11" height="11" fill="#00A4EF"/>
              <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
            </svg>
          </div>
          <span className="text-[11px] font-medium text-muted-foreground min-[390px]:text-xs sm:text-sm">Microsoft Partner</span>
          <div className="size-1.5 rounded-full bg-accent animate-pulse" />
          <span className="text-[11px] font-medium text-muted-foreground min-[390px]:text-xs sm:text-sm">Available for Projects</span>
        </div>

        <h1 className="mx-auto mb-4 max-w-[10.5ch] px-1 text-[clamp(2.45rem,10vw,4.5rem)] font-bold leading-[0.98] tracking-tight min-[390px]:max-w-[11ch] sm:mb-6 sm:max-w-none sm:px-2 sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl">
          <span className="text-foreground">Automate. Integrate.</span>
          <br />
          <span className="text-gradient">Scale.</span>
        </h1>

        <p className="mx-auto mb-3 max-w-[22rem] px-2 text-[clamp(1.1rem,4.4vw,1.45rem)] leading-relaxed text-muted-foreground min-[390px]:max-w-[23rem] min-[430px]:max-w-[25rem] sm:mb-4 sm:max-w-3xl sm:text-lg md:text-xl">
          Microsoft Dynamics 365 & Intelligent Automation consulting for high-performance operations.
        </p>

        <p className="mx-auto mb-7 max-w-[20.5rem] px-2 text-[0.95rem] text-muted-foreground/80 min-[390px]:max-w-[22rem] min-[390px]:text-base min-[430px]:max-w-[24rem] sm:mb-10 sm:max-w-2xl md:text-lg">
          Built for scalable operations, measurable ROI, and enterprise-grade reliability.
        </p>

        <div className="mx-auto flex w-full max-w-[21rem] flex-col items-stretch justify-center gap-3 px-1 min-[390px]:max-w-[22rem] min-[430px]:max-w-[24rem] sm:max-w-none sm:flex-row sm:items-center sm:gap-4 sm:px-2">
          <Button 
            size="lg" 
            className="w-full rounded-lg px-4 py-4 text-sm font-medium leading-tight shadow-lg transition-all hover:-translate-y-0.5 min-[390px]:text-base sm:w-auto sm:px-6 sm:py-5 md:px-8 md:py-6 md:text-lg"
            onClick={() => scrollToContactSection()}
          >
            <Calendar className="mr-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            <span className="whitespace-normal sm:whitespace-nowrap">Contact Polped</span>
            <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full rounded-lg border-primary/15 bg-background/80 px-4 py-4 text-sm font-medium leading-tight text-foreground shadow-sm hover:bg-background min-[390px]:text-base sm:w-auto sm:px-6 sm:py-5 md:px-8 md:py-6 md:text-lg"
            onClick={scrollToServices}
          >
            <span className="whitespace-normal sm:whitespace-nowrap">Explore Services</span>
          </Button>
        </div>

        <div className="mt-10 border-t border-border/50 px-2 pt-6 sm:mt-16 sm:pt-8">
          <p className="mb-4 text-xs text-muted-foreground min-[390px]:text-sm sm:mb-6">
            Trusted by enterprise environments across multiple industries
          </p>
          <div className="mx-auto flex max-w-[21rem] flex-wrap justify-center gap-2.5 text-[11px] text-muted-foreground/60 min-[390px]:max-w-[23rem] min-[390px]:gap-3 min-[390px]:text-xs min-[430px]:max-w-[24rem] sm:max-w-none sm:gap-4 sm:text-sm md:gap-6">
            <span className="rounded-lg border border-border/70 bg-background/70 px-3 py-1.5 shadow-sm sm:px-4 sm:py-2">Insurance</span>
            <span className="rounded-lg border border-border/70 bg-background/70 px-3 py-1.5 shadow-sm sm:px-4 sm:py-2">Energy & Utilities</span>
            <span className="rounded-lg border border-border/70 bg-background/70 px-3 py-1.5 shadow-sm sm:px-4 sm:py-2">Manufacturing</span>
            <span className="rounded-lg border border-border/70 bg-background/70 px-3 py-1.5 shadow-sm sm:px-4 sm:py-2">Healthcare</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
