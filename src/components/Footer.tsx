import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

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
    <footer className="border-t border-border/80 bg-secondary/55 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="col-span-1">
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
            <p className="text-muted-foreground mb-4 text-sm sm:text-base max-w-sm">
              Intelligent Automation & Dynamics 365 Consulting. Enterprise-grade solutions for scalable operations.
            </p>
            <div className="space-y-2">
              <p className="text-muted-foreground text-sm">info@polped.com</p>
              <p className="text-muted-foreground text-sm">+351 914 394 752</p>
              <p className="text-muted-foreground text-sm">Lisbon, Portugal • Worldwide</p>
            </div>
          </div>
          
          <div>
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-4">Navigation</h4>
            <ul className="space-y-3">
              <li>
                <button 
                  onClick={() => scrollToSection('#services')} 
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#use-cases')} 
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
                >
                  Case Studies
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#about')} 
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
                >
                  About
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('/blog')}
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
                >
                  Blog
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('#calendly')} 
                  className="text-muted-foreground hover:text-foreground transition-colors text-sm sm:text-base"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-base sm:text-lg font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-3 text-muted-foreground text-sm sm:text-base">
              <li>Intelligent Automation</li>
              <li>Power Platform Solutions</li>
              <li>Dynamics 365 Field Service</li>
              <li>Dynamics 365 Sales</li>
              <li>Dynamics 365 Business Central</li>
              <li>Enterprise Integrations</li>

            </ul>
          </div>
        </div>
        
        <div className="border-t border-border/80 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-muted-foreground text-xs sm:text-sm">
              &copy; 2025 POLPED. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="/privacy" className="text-muted-foreground hover:text-foreground text-xs sm:text-sm transition-colors">Privacy Policy</a>
              <a href="/terms" className="text-muted-foreground hover:text-foreground text-xs sm:text-sm transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
