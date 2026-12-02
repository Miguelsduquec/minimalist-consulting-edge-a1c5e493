import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCookieConsent } from '@/components/CookieConsentProvider';
import { CONTACT_HASH, scrollToContactSection } from '@/utils/contact';
import { scrollToSelectorWithOffset } from '@/utils/scroll';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { openPreferences } = useCookieConsent();

  const scrollToSection = (href: string) => {
    if (!href.startsWith('#')) {
      navigate(href);
      return;
    }

    if (location.pathname !== '/') {
      navigate(`/${href}`);
      return;
    }

    if (href === CONTACT_HASH) {
      scrollToContactSection();
      return;
    }

    scrollToSelectorWithOffset(href);
  };

  const companyLinks = [
    { label: 'Services', href: '#services' },
    { label: 'Case Studies', href: '#use-cases' },
    { label: 'About', href: '#about' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: CONTACT_HASH },
  ];

  const serviceLinks = [
    { label: 'Dynamics 365', href: '/crm' },
    { label: 'Copilot Studio', href: '#copilotstudio' },
    { label: 'Power Apps', href: '/powerapps' },
    { label: 'Workflow Automation', href: '/automate' },
    { label: 'Dynamics 365 Support', href: '/support' },
    { label: 'Turnkey Projects', href: '/turnkey-pp' },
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
              Microsoft Dynamics 365 and Copilot Studio consultancy, based in Lisbon and working
              worldwide.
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

          <nav aria-label="Footer navigation" className="min-w-0">
            <h4 className="mb-4 text-sm font-semibold text-foreground sm:text-base">Company</h4>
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

          <nav aria-label="Services" className="min-w-0">
            <h4 className="mb-4 text-sm font-semibold text-foreground sm:text-base">Services</h4>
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
              &copy; {new Date().getFullYear()} Polped. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-x-4 gap-y-2 sm:gap-x-6">
              <a href="/privacy" className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">Privacy Policy</a>
              <a href="/terms" className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm">Terms of Service</a>
              <button
                type="button"
                onClick={openPreferences}
                className="text-xs text-muted-foreground transition-colors hover:text-foreground sm:text-sm"
              >
                Cookie Settings
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
