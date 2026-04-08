import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToHash = (hash: string) => {
    const element = document.querySelector(hash);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    if (location.pathname === '/' && location.hash) {
      const timer = window.setTimeout(() => scrollToHash(location.hash), 80);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [location.hash, location.pathname]);

  const scrollToHero = () => {
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const scrollToBlogTop = () => {
    if (location.pathname !== '/blog') {
      navigate('/blog');
      return;
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { name: 'Home', href: '#', action: scrollToHero },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#use-cases' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '/blog', action: scrollToBlogTop },
    { name: 'Contact', href: '#calendly' },
  ];

  const scrollToSection = (href: string, customAction?: () => void) => {
    if (customAction) {
      customAction();
      return;
    }

    if (href.startsWith('#')) {
      if (location.pathname !== '/') {
        navigate(`/${href}`);
      } else {
        scrollToHash(href);
      }
    } else {
      navigate(href);
    }
  };

  const scrollToCalendly = () => {
    if (location.pathname !== '/') {
      navigate('/#calendly');
    } else {
      scrollToHash('#calendly');
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-3 py-3 sm:px-4 lg:px-8">
        <div className="flex flex-col gap-3 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <button
                onClick={scrollToHero}
                className="group flex min-w-0 items-center gap-2 text-left transition-colors duration-200 sm:gap-2.5"
              >
                <img
                  src="/logo-polped.png"
                  alt="Polped logo"
                  className="h-9 w-auto sm:h-11"
                />
                <span className="truncate text-sm font-bold tracking-[0.14em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-lg sm:tracking-[0.18em]">
                  POLPED
                </span>
              </button>
              <div className="hidden items-center gap-1 rounded-full border border-border/80 bg-background/70 px-2 py-1 shadow-sm md:flex">
                <svg width="12" height="12" className="sm:w-3.5 sm:h-3.5" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="11" height="11" fill="#F25022"/>
                  <rect x="12" width="11" height="11" fill="#7FBA00"/>
                  <rect y="12" width="11" height="11" fill="#00A4EF"/>
                  <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
                </svg>
                <span className="hidden text-[10px] text-muted-foreground md:inline">
                  Microsoft Partner
                </span>
              </div>
            </div>

            <Button
              className="h-auto shrink-0 px-3 py-2 text-[11px] shadow-sm lg:hidden sm:px-4 sm:text-xs md:text-sm"
              onClick={scrollToCalendly}
            >
              <span className="hidden sm:inline">Free Discovery Call</span>
              <span className="sm:hidden">Call</span>
            </Button>
          </div>

          <div className="lg:flex lg:justify-center">
            <div className="grid auto-rows-fr grid-cols-3 gap-1.5 rounded-[1.5rem] border border-border/80 bg-background/70 p-1.5 shadow-sm sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href, item.action)}
                  className="flex h-full min-w-0 items-center justify-center rounded-full px-2.5 py-2 text-center text-[11px] font-medium leading-4 text-muted-foreground transition-colors duration-200 hover:bg-secondary/80 hover:text-foreground sm:px-4 sm:text-sm"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex lg:justify-end">
            <Button
              className="px-4 py-2 text-sm shadow-sm xl:px-6"
              onClick={scrollToCalendly}
            >
              <span className="whitespace-nowrap">Free Discovery Call</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
