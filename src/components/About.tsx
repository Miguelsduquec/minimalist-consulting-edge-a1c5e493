import React from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin, Globe, Award } from "lucide-react";
import { scrollToContactSection } from "@/utils/contact";
import { useCopy } from '@/i18n';

const copy = {
  en: {
    heading: 'Meet Miguel Duque',
    lead: "Hi, I'm Miguel — Electrical Engineer turned Automation Consultant. With 7+ years in RPA, Power Platform, and Dynamics 365, I help businesses cut manual work, improve operations, and stay competitive.",
    body: 'I help organizations automate critical business processes, integrate complex systems, and unlock real value from the Microsoft ecosystem — using Intelligent Automation, Power Platform, and Dynamics 365.',
    location: 'Based in Lisbon, Portugal',
    remote: 'Remote & On-site Worldwide',
    cta: 'Work with Me',
    photoAlt: 'Portrait of Miguel Duque',
    partner: 'Microsoft Partner',
    certified: 'Microsoft Certified',
  },
  pt: {
    heading: 'Conheça o Miguel Duque',
    lead: 'Olá, sou o Miguel — engenheiro eletrotécnico que se tornou consultor de automação. Com mais de 7 anos em RPA, Power Platform e Dynamics 365, ajudo empresas a reduzir trabalho manual, melhorar operações e manter-se competitivas.',
    body: 'Ajudo organizações a automatizar processos críticos, integrar sistemas complexos e tirar valor real do ecossistema Microsoft — com automação inteligente, Power Platform e Dynamics 365.',
    location: 'Sediado em Lisboa, Portugal',
    remote: 'Remoto e presencial, em todo o mundo',
    cta: 'Trabalhar comigo',
    photoAlt: 'Retrato de Miguel Duque',
    partner: 'Parceiro Microsoft',
    certified: 'Certificações Microsoft',
  },
};

const About = () => {
  const t = useCopy(copy);
  const certifications = [
    { code: "AZ-900", name: "Azure Fundamentals" },
    { code: "PL-900", name: "Power Platform Fundamentals" },
    { code: "PL-400", name: "Power Platform Developer" },
  ];

  return (
    <section
      id="about"
      className="scroll-mt-32 bg-background px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-16">
          {/* LEFT — Content */}
          <div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6">
              {t.heading}
            </h2>

            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              {t.lead}
            </p>

            <p className="text-muted-foreground mb-8 leading-relaxed">
              {t.body}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                <span>{t.location}</span>
              </div>
              <div className="flex items-center gap-2 text-sm sm:text-base text-muted-foreground">
                <Globe className="h-4 w-4 sm:h-5 sm:w-5 text-primary flex-shrink-0" />
                <span>{t.remote}</span>
              </div>
            </div>

            <Button
              className="h-auto w-full bg-primary px-4 py-3 text-sm leading-tight text-primary-foreground hover:bg-primary/90 sm:w-auto sm:px-6 sm:text-base"
              onClick={() => scrollToContactSection()}
            >
              <span className="whitespace-normal sm:whitespace-nowrap">{t.cta}</span>
              <ArrowRight className="ml-2 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" />
            </Button>
          </div>

          {/* RIGHT — Photo + Badge + Certifications */}
          <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6 lg:gap-4">
            {/* Photo + Partner badge */}
            <div className="relative w-full max-w-[220px] sm:max-w-[260px] lg:max-w-[240px] flex-shrink-0">
              <div className="w-full aspect-[4/5] overflow-hidden rounded-2xl border border-border/70 shadow-[0_34px_90px_-50px_rgba(15,23,42,0.35)]">
                <img
                  src="/images/miguel-duque-portrait.jpg"
                  alt={t.photoAlt}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  className="w-full h-full object-cover object-center"
                />
              </div>

              <div className="absolute bottom-3 left-0 w-full px-3">
                <div className="surface-panel rounded-full py-2.5 sm:py-3">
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
                      {t.partner}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="surface-panel-strong w-full max-w-md rounded-xl p-4 sm:p-6 lg:-ml-2 lg:max-w-[420px]">
              <div className="flex items-center gap-2 mb-3 sm:mb-4">
                <Award className="h-4 w-4 sm:h-5 sm:w-5 text-primary" />
                <h3 className="text-sm sm:text-base font-semibold text-foreground">
                  {t.certified}
                </h3>
              </div>

              <div className="space-y-2 sm:space-y-3">
                {certifications.map((cert, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between gap-3 rounded-lg bg-background/75 p-2.5 sm:p-3"
                  >
                    <div className="min-w-0">
                      <span className="text-xs sm:text-sm font-medium text-primary">
                        {cert.code}
                      </span>
                      <p className="break-words text-xs text-muted-foreground">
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
