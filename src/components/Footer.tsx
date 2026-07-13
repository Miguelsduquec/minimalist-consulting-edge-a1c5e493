import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useCookieConsent } from '@/components/CookieConsentProvider';
import { CONTACT_HASH } from '@/utils/contact';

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

    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="border-t border-border/80 bg-secondary/55 px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 grid grid-cols-1 gap-6 sm:gap-8 md:mb-12 md:grid-cols-3">
          <div className="col-span-1 min-w-0">
            <div className="mb-4 flex items-center gap-3">
              <img
                src="/logo-polped.png"
                alt="Polped logo"
                className="h-14 w-auto sm:h-16"
              />
              <div>
                <h3 className="text-xl font-bold text-foreground sm:text-2xl">POLPED</h3>
                <p className="text-xs uppercase tracking-[0.28em] text-muted-foreground">
                  Consultancy
                </p>
              </div>
            </div>
            <div className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-2.5 py-1 shadow-sm">
              <svg width="14" height="14" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="11" height="11" fill="#F25022"/>
                <rect x="12" width="11" height="11" fill="#7FBA00"/>
                <rect y="12" width="11" height="11" fill="#00A4EF"/>
                <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
              </svg>
              <span className="text-xs text-muted-foreground">Microsoft Partner</span>
            </div>
            <p className="mb-4 max-w-sm text-sm text-muted-foreground sm:text-base">
              Intelligent Automation & Dynamics 365 Consulting. Enterprise-grade solutions for scalable operations.
            </p>
            <div className="space-y-2">
              <p className="break-all text-sm text-muted-foreground">info@polped.com</p>
              <p className="text-sm text-muted-foreground">+351 914 394 752</p>
              <p className="text-sm text-muted-foreground">Lisbon, Portugal • Worldwide</p>
            </div>
          </div>
          
          <div className="min-w-0 rounded-[1.5rem] border border-border/70 bg-background/55 p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
            <h4 className="mb-4 text-base font-semibold text-foreground sm:text-lg">Navigation</h4>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2 min-[480px]:grid-cols-2 md:block md:space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('#services')} 
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#use-cases')} 
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#about')} 
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('/blog')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/crm')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Dynamics CRM Solutions
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/migration')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  System Migrations
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/powerapps')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Custom Power Apps
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/support')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Dynamics Support
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/contact-d365')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Get a Turnkey Quote
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/about-d365')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Dedicated Consultant
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/integration-d365')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  D365 & Power Platform
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/turnkey-pp')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Turnkey IT Projects
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/automate')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Workflow Automation
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('/#powerautomatedesktop')}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Power Automate Desktop
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection(CONTACT_HASH)}
                  className="w-full text-left text-sm leading-5 text-muted-foreground transition-colors hover:text-foreground sm:text-base sm:leading-6"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="min-w-0 rounded-[1.5rem] border border-border/70 bg-background/55 p-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0">
            <h4 className="mb-4 text-base font-semibold text-foreground sm:text-lg">Services</h4>
            <ul className="grid grid-cols-1 gap-x-4 gap-y-2 text-sm text-muted-foreground min-[480px]:grid-cols-2 sm:text-base md:block md:space-y-3">
              <li>Intelligent Automation</li>
              <li>Dynamics CRM Solutions</li>
              <li>System Migrations</li>
              <li>Power Platform Solutions</li>
              <li>Custom Power Apps</li>
              <li>Dynamics Support</li>
              <li>D365 &amp; Power Platform</li>
              <li>Turnkey IT Projects</li>
              <li>Workflow Automation</li>
              <li>Power Automate Desktop</li>
              <li>Dynamics 365 Field Service</li>
              <li>Dynamics 365 Sales</li>
              <li>Dynamics 365 Business Central</li>
              <li>Enterprise Integrations</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/80 pt-6 sm:pt-8">
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground sm:text-sm">
              &copy; 2025 POLPED. All rights reserved.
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
