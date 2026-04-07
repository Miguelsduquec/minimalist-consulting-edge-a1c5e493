import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToHero = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  const navItems = [
    { name: 'Home', href: '#', action: scrollToHero },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#use-cases' },
    { name: 'About', href: '#about' },
  ];

  const scrollToSection = (href: string, customAction?: () => void) => {
    if (customAction) {
      customAction();
      return;
    }
    
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.location.href = href;
    }
    setIsOpen(false);
  };

  const scrollToCalendly = () => {
    const element = document.querySelector('#calendly');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center gap-2 sm:gap-3">
            <button
              onClick={scrollToHero}
              className="group flex items-center gap-2.5 transition-colors duration-200"
            >
              <img
                src="/logo-polped.png"
                alt="Polped logo"
                className="h-10 w-auto sm:h-11"
              />
              <span className="text-lg font-bold tracking-[0.18em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-xl">
                POLPED
              </span>
            </button>
            <div className="hidden xs:flex items-center gap-1 sm:gap-1.5 rounded-full border border-border/80 bg-background/70 px-2 py-1 shadow-sm">
              <svg width="12" height="12" className="sm:w-3.5 sm:h-3.5" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="11" height="11" fill="#F25022"/>
                <rect x="12" width="11" height="11" fill="#7FBA00"/>
                <rect y="12" width="11" height="11" fill="#00A4EF"/>
                <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
              </svg>
              <span className="text-[10px] sm:text-xs text-muted-foreground hidden sm:inline">Microsoft Partner</span>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center gap-2 rounded-full border border-border/80 bg-background/70 p-1.5 shadow-sm">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href, item.action)}
                  className="rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary/80 hover:text-foreground"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden md:block">
            <Button 
              className="px-3 py-1.5 text-[11px] leading-tight shadow-sm sm:px-4 sm:py-2 sm:text-xs md:px-6 md:text-sm"
              onClick={scrollToCalendly}
            >
              <span className="whitespace-nowrap">Free Discovery Call</span>
            </Button>
          </div>

          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-foreground focus:outline-none focus:text-foreground"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="md:hidden">
            <div className="surface-panel mt-2 flex flex-col gap-1 rounded-2xl px-2 pb-3 pt-2 sm:px-3">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href, item.action)}
                  className="block w-full rounded-xl px-3 py-2.5 text-left text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary/70 hover:text-foreground sm:text-base"
                >
                  {item.name}
                </button>
              ))}
              <div className="pt-3 sm:pt-4">
                <Button 
                  className="w-full px-4 py-2.5 text-xs leading-tight shadow-sm sm:text-sm md:text-base"
                  onClick={scrollToCalendly}
                >
                  <span className="whitespace-nowrap">Free Discovery Call</span>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
