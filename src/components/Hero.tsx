import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Calendar } from 'lucide-react';
import { scrollToContactSection } from '@/utils/contact';
import PartnerAvailabilityBadge from '@/components/PartnerAvailabilityBadge';
import { scrollToSelectorWithOffset } from '@/utils/scroll';

// Client logos (files in /public/images/clients). `size` sets the rendered height per logo.
const clients: { name: string; logo: string; size: string }[] = [
  { name: 'Galp', logo: '/images/clients/galp.svg', size: 'h-8 sm:h-10' },
  { name: 'Caixa Geral de Depósitos', logo: '/images/clients/cgd.png', size: 'h-9 sm:h-11' },
  { name: 'Zurich Seguros', logo: '/images/clients/zurich.png', size: 'h-10 sm:h-12' },
  { name: 'Vallourec', logo: '/images/clients/vallourec.png', size: 'h-7 sm:h-9' },
  { name: 'Seguradora Balta', logo: '/images/clients/balta.png', size: 'h-12 sm:h-14' },
];

const Hero = () => {
  const scrollToServices = () => {
    scrollToSelectorWithOffset('#services');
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
        <PartnerAvailabilityBadge />

        <h1 className="mx-auto mb-5 max-w-[16ch] px-1 text-[clamp(2.1rem,8.4vw,4.25rem)] font-bold leading-[1.02] tracking-tight text-foreground sm:mb-7 sm:px-2 lg:text-[4.5rem]">
          Dynamics 365 and Copilot Studio, built by the person you talk to.
        </h1>

        <p className="mx-auto mb-8 max-w-[34rem] px-2 sm:max-w-[42rem] text-[clamp(1.02rem,3.9vw,1.25rem)] leading-relaxed text-muted-foreground sm:mb-10">
          Polped implements, extends and supports Microsoft Dynamics 365 and Copilot Studio. No hand-off
          between whoever sells the project and whoever delivers it.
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
          {/* Mobile: single-line auto-scrolling carousel */}
          <div
            className="relative -mx-3 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] sm:hidden"
            aria-label="Companies I have worked with"
            role="region"
          >
            <ul className="flex w-max animate-marquee items-center motion-reduce:animate-none">
              {[...clients, ...clients].map((client, i) => (
                <li
                  key={`${client.name}-${i}`}
                  aria-hidden={i >= clients.length}
                  className="flex h-12 flex-shrink-0 items-center justify-center px-6"
                >
                  <img
                    src={client.logo}
                    alt={i >= clients.length ? '' : client.name}
                    decoding="async"
                    className={`${client.size} w-auto max-w-[9rem] object-contain`}
                  />
                </li>
              ))}
            </ul>
          </div>

          {/* Tablet & desktop: static row */}
          <ul
            aria-label="Companies I have worked with"
            className="hidden flex-wrap items-center justify-center gap-x-12 gap-y-5 sm:flex md:gap-x-16"
          >
            {clients.map((client) => (
              <li key={client.name} className="flex h-14 items-center justify-center">
                <img
                  src={client.logo}
                  alt={client.name}
                  decoding="async"
                  className={`${client.size} w-auto max-w-[11rem] object-contain`}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Hero;
