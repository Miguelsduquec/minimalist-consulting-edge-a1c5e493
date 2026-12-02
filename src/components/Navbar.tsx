import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { CONTACT_HASH, CONTACT_ROUTE, scrollToContactSection } from '@/utils/contact';
import { scrollToSelectorWithOffset } from '@/utils/scroll';
import { localizePath, storeLang, stripLangPrefix, useCopy, useLang, type Lang } from '@/i18n';

const copy = {
  en: {
    home: 'Home',
    services: 'Services',
    caseStudies: 'Case Studies',
    about: 'About',
    blog: 'Blog',
    contact: 'Contact',
    contactCta: 'Contact Polped',
    partner: 'Microsoft Partner',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    homeLabel: 'Polped home',
    language: 'Language',
  },
  pt: {
    home: 'Início',
    services: 'Serviços',
    caseStudies: 'Casos de estudo',
    about: 'Sobre',
    blog: 'Blog',
    contact: 'Contacto',
    contactCta: 'Contactar a Polped',
    partner: 'Parceiro Microsoft',
    openMenu: 'Abrir menu',
    closeMenu: 'Fechar menu',
    homeLabel: 'Página inicial da Polped',
    language: 'Idioma',
  },
};

const LanguageSwitch = ({
  lang,
  label,
  onChange,
}: {
  lang: Lang;
  label: string;
  onChange: (lang: Lang) => void;
}) => (
  <div
    role="group"
    aria-label={label}
    className="flex h-10 items-center rounded-xl border border-border/80 bg-background/80 p-1 text-xs font-semibold"
  >
    {(['pt', 'en'] as const).map((option) => (
      <button
        key={option}
        type="button"
        lang={option === 'pt' ? 'pt-PT' : 'en'}
        aria-pressed={lang === option}
        onClick={() => onChange(option)}
        className={`h-full rounded-lg px-2.5 uppercase transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
          lang === option
            ? 'bg-foreground text-background'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        {option}
      </button>
    ))}
  </div>
);

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const lang = useLang();
  const t = useCopy(copy);
  const basePath = stripLangPrefix(location.pathname);
  const homePath = localizePath('/', lang);
  const goTo = (path: string) => navigate(localizePath(path, lang));

  const switchLanguage = (next: Lang) => {
    if (next === lang) return;
    storeLang(next);
    setMenuOpen(false);
    navigate(`${localizePath(basePath, next)}${location.search}${location.hash}`);
  };

  // Close the mobile menu on route change, on Escape, and when resizing to desktop.
  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    const desktop = window.matchMedia('(min-width: 1024px)');
    const onBreakpoint = () => desktop.matches && setMenuOpen(false);
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onBreakpoint);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onBreakpoint);
    };
  }, [menuOpen]);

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
    if (basePath === '/' && location.hash) {
      const timer = window.setTimeout(() => scrollToHash(location.hash), 80);
      return () => window.clearTimeout(timer);
    }

    return undefined;
  }, [location.hash, location.pathname]);

  const scrollToHero = () => {
    if (basePath !== '/') {
      navigate(homePath);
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
      if (basePath !== '/') {
        goTo(`/${href}`);
      } else {
        scrollToHash(href);
      }
    } else {
      goTo(href);
    }
  };

  const scrollToContact = () => {
    if (basePath !== '/') {
      goTo(CONTACT_ROUTE);
    } else {
      scrollToContactSection();
    }
  };

  const navItems = [
    { name: t.home, href: '#', action: scrollToHero },
    { name: t.services, href: '#services' },
    { name: t.caseStudies, href: '#use-cases' },
    { name: t.about, href: '#about' },
    { name: t.blog, href: '/blog', action: scrollToBlogTop },
    { name: t.contact, href: CONTACT_ROUTE, action: scrollToContact },
  ];

  const handleNavClick = (href: string, action?: () => void) => {
    setMenuOpen(false);
    scrollToSection(href, action);
  };

  const handleContactClick = () => {
    setMenuOpen(false);
    scrollToContact();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        {/* Brand */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            onClick={scrollToHero}
            className="group flex min-w-0 items-center gap-2.5 rounded-lg text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label={t.homeLabel}
          >
            <img src="/logo-polped.png" alt="" className="h-9 w-auto sm:h-10" />
            <span className="truncate text-base font-bold tracking-[0.16em] text-foreground transition-colors duration-200 group-hover:text-primary sm:text-lg">
              POLPED
            </span>
          </button>
          <div className="hidden items-center gap-1.5 rounded-full border border-border/80 bg-background/70 px-2.5 py-1 xl:flex">
            <svg width="12" height="12" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="11" height="11" fill="#F25022"/>
              <rect x="12" width="11" height="11" fill="#7FBA00"/>
              <rect y="12" width="11" height="11" fill="#00A4EF"/>
              <rect x="12" y="12" width="11" height="11" fill="#FFB900"/>
            </svg>
            <span className="text-[11px] text-muted-foreground">{t.partner}</span>
          </div>
        </div>

        {/* Desktop links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <li key={item.name}>
              <button
                onClick={() => handleNavClick(item.href, item.action)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors duration-200 hover:bg-secondary/80 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring xl:px-4"
              >
                {item.name}
              </button>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2">
          <Button
            className="hidden h-10 px-4 text-sm shadow-sm sm:inline-flex xl:px-5"
            onClick={handleContactClick}
          >
            {t.contactCta}
          </Button>
          <LanguageSwitch lang={lang} label={t.language} onChange={switchLanguage} />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? t.closeMenu : t.openMenu}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border/80 bg-background/80 text-foreground transition-colors hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring lg:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & tablet menu: vertical list below the bar */}
      {menuOpen ? (
        <>
          <div
            className="fixed inset-0 top-16 -z-10 bg-foreground/10 sm:top-[4.5rem] lg:hidden"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <div
            id="mobile-menu"
            className="absolute inset-x-0 top-full border-b border-border/80 bg-background shadow-lg lg:hidden"
          >
            <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
              {navItems.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => handleNavClick(item.href, item.action)}
                    className="flex w-full items-center rounded-xl px-3 py-3.5 text-left text-base font-medium text-foreground transition-colors hover:bg-secondary/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
              <li className="mt-2 border-t border-border/70 pt-4 pb-1">
                <Button className="h-12 w-full text-base" onClick={handleContactClick}>
                  {t.contactCta}
                </Button>
              </li>
            </ul>
          </div>
        </>
      ) : null}
    </nav>
  );
};

export default Navbar;
