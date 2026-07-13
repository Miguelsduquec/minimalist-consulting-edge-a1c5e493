import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CONTACT_HASH, CONTACT_ROUTE, scrollToContactSection } from '@/utils/contact';
import { scrollToSelectorWithOffset } from '@/utils/scroll';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToHash = (hash: string) => {
    if (hash === CONTACT_HASH) {
      scrollToContactSection();
      return;
    }

    const element = document.querySelector(hash);
    if (element) {
      scrollToSelectorWithOffset(hash);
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

  const scrollToContact = () => {
    if (location.pathname !== '/') {
      navigate(CONTACT_ROUTE);
    } else {
      scrollToContactSection();
    }
  };

  const navItems = [
    { name: 'Home', href: '#', action: scrollToHero },
    { name: 'Services', href: '#services' },
    { name: 'Case Studies', href: '#use-cases' },
    { name: 'About', href: '#about' },
    { name: 'Blog', href: '/blog', action: scrollToBlogTop },
    { name: 'Contact', href: CONTACT_ROUTE, action: scrollToContact },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/80 backdrop-blur-xl">
      <div className="mx-auto w-full max-w-[29rem] px-3 py-2.5 min-[430px]:max-w-[31rem] min-[430px]:px-4 sm:max-w-4xl sm:px-4 lg:max-w-7xl lg:px-8">
        <div className="flex flex-col gap-2.5 lg:grid lg:grid-cols-[auto_1fr_auto] lg:items-center lg:gap-4">
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex min-w-0 items-center gap-2 sm:gap-3">
              <button
                onClick={scrollToHero}
                className="group flex min-w-0 items-center gap-2 text-left transition-colors duration-200 sm:gap-2.5"
              >
                <img
                  src="/logo-polped.png"
                  alt="Polped logo"
                  className="h-8 w-auto min-[390px]:h-9 sm:h-11"
                />
                <span className="truncate text-[0.95rem] font-bold tracking-[0.16em] text-foreground transition-colors duration-200 group-hover:text-primary min-[390px]:text-base sm:text-lg sm:tracking-[0.18em]">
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
              className="h-auto min-h-[2.5rem] shrink-0 rounded-xl px-3 py-2 text-[11px] shadow-sm lg:hidden min-[390px]:px-3.5 min-[390px]:text-xs md:text-sm"
              onClick={scrollToContact}
            >
              <span className="hidden sm:inline">Contact Polped</span>
              <span className="sm:hidden">Call</span>
            </Button>
          </div>

          <div className="lg:flex lg:justify-center">
            <div className="grid w-full auto-rows-fr grid-cols-3 gap-1 rounded-[1.35rem] border border-border/80 bg-background/70 p-1 shadow-sm min-[390px]:gap-1.5 min-[390px]:rounded-[1.5rem] min-[390px]:p-1.5 sm:flex sm:flex-wrap sm:items-center sm:justify-center sm:gap-2">
              {navItems.map((item) => (
                <button
                  key={item.name}
                  onClick={() => scrollToSection(item.href, item.action)}
                  className="flex min-h-[2.45rem] h-full min-w-0 items-center justify-center rounded-full px-2 py-1.5 text-center text-[11px] font-medium leading-[1.15] text-muted-foreground transition-colors duration-200 hover:bg-secondary/80 hover:text-foreground min-[390px]:min-h-[2.7rem] min-[390px]:px-2.5 min-[390px]:py-2 min-[390px]:text-xs sm:px-4 sm:text-sm"
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex lg:justify-end">
            <Button
              className="px-4 py-2 text-sm shadow-sm xl:px-6"
              onClick={scrollToContact}
            >
              <span className="whitespace-nowrap">Contact Polped</span>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
