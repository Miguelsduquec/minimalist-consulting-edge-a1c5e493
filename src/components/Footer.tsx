import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCookieConsent } from '@/components/CookieConsentProvider';
import { CONTACT_HASH, scrollToContactSection } from '@/utils/contact';
import { scrollToSelectorWithOffset } from '@/utils/scroll';
import { localizePath, stripLangPrefix, useCopy, useLang } from '@/i18n';

const copy = {
  en: {
    tagline: 'Microsoft Dynamics 365 and Copilot Studio consultancy, based in Lisbon and working worldwide.',
    company: 'Company',
    services: 'Services',
    caseStudies: 'Case Studies',
    about: 'About',
    blog: 'Blog',
    contact: 'Contact',
    support: 'Dynamics 365 Support',
    automation: 'Workflow Automation',
    turnkey: 'Turnkey Projects',
    rights: 'All rights reserved.',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    cookies: 'Cookie Settings',
    footerNav: 'Footer navigation',
  },
  pt: {
    tagline: 'Consultora de Microsoft Dynamics 365 e Copilot Studio, sediada em Lisboa e a trabalhar em todo o mundo.',
    company: 'Empresa',
    services: 'Serviços',
    caseStudies: 'Casos de estudo',
    about: 'Sobre',
    blog: 'Blog',
    contact: 'Contacto',
    support: 'Suporte Dynamics 365',
    automation: 'Automação de processos',
    turnkey: 'Projetos chave na mão',
    rights: 'Todos os direitos reservados.',
    privacy: 'Política de Privacidade',
    terms: 'Termos de Serviço',
    cookies: 'Definições de cookies',
    footerNav: 'Navegação do rodapé',
  },
};

const Footer = () => {
  const t = useCopy(copy);
  const lang = useLang();
  const navigate = useNavigate();
  const location = useLocation();
  const { openPreferences } = useCookieConsent();

  const scrollToSection = (href: string) => {
    if (!href.startsWith('#')) {
      navigate(localizePath(href, lang));
      return;
    }

    if (stripLangPrefix(location.pathname) !== '/') {
      navigate(localizePath(`/${href}`, lang));
      return;
    }

    if (href === CONTACT_HASH) {
      scrollToContactSection();
      return;
    }

    scrollToSelectorWithOffset(href);
  };

  const companyLinks = [
    { label: t.services, href: '#services' },
    { label: t.caseStudies, href: '#use-cases' },
    { label: t.about, href: '#about' },
    { label: t.blog, href: '/blog' },
    { label: t.contact, href: CONTACT_HASH },
  ];

  const serviceLinks = [
    { label: 'Dynamics 365', href: '/crm' },
    { label: 'Copilot Studio', href: '/copilot-studio' },
    { label: 'Power Apps', href: '/powerapps' },
    { label: t.automation, href: '/automate' },
    { label: t.support, href: '/support' },
    { label: t.turnkey, href: '/turnkey-pp' },
  ];

  return (
    <footer className="border-t border-border/80 bg-secondary/55 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid grid-cols-2 gap-x-6 gap-y-10 md:mb-12 md:grid-cols-[1.4fr_1fr_1fr] md:gap-x-10">
          <div className="col-span-2 min-w-0 md:col-span-1">
            <div className="mb-4 flex items-center gap-3">
              <img src="/logo-polped.png" alt="Polped logo" className="h-12 w-auto sm:h-14" />
              <span className="text-xl font-bold tracking-[0.12em] text-foreground">POLPED</span>
            </div>
            <p className="mb-5 max-w-sm text-sm leading-6 text-muted-foreground sm:text-base">
              {t.tagline}
            </p>
            <div className="flex flex-col gap-1.5 text-sm text-muted-foreground">
              <a href="mailto:info@polped.com" className="w-fit transition-colors hover:text-foreground">
                info@polped.com
              </a>
              <a href="tel:+351914394752" className="w-fit transition-colors hover:text-foreground">
                +351 914 394 752
              </a>
            </div>
          </div>

          <nav aria-label={t.footerNav} className="min-w-0">
            <h4 className="mb-4 text-sm font-semibold text-foreground sm:text-base">{t.company}</h4>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-left text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-[0.95rem]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label={t.services} className="min-w-0">
            <h4 className="mb-4 text-sm font-semibold text-foreground sm:text-base">{t.services}</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-left text-sm text-muted-foreground transition-colors hover:text-foreground sm:text-[0.95rem]"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-border/80 pt-6 sm:pt-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground sm:text-sm">
              &copy; {new Date().getFullYear()} Polped. {t.rights}
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-6">
              <a href={localizePath('/privacy', lang)} className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">{t.privacy}</a>
              <a href={localizePath('/terms', lang)} className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">{t.terms}</a>
              <button
                type="button"
                onClick={openPreferences}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
              >
                {t.cookies}
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
