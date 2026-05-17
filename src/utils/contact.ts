export const CONTACT_HASH = '#contact';
export const CONTACT_ROUTE = '/#contact';
const CONTACT_SCROLL_OFFSET = 144;
const LEGACY_CALENDLY_HASH = '#calendly';
const LEGACY_CALENDLY_ROUTE = '/#calendly';

export const normalizeContactHref = (href: string) => {
  if (href === '/contact') return CONTACT_ROUTE;
  if (href === '/#contact') return CONTACT_ROUTE;
  if (href === LEGACY_CALENDLY_HASH) return CONTACT_HASH;
  if (href === LEGACY_CALENDLY_ROUTE) return CONTACT_ROUTE;
  return href;
};

export const scrollToContactSection = (behavior: ScrollBehavior = 'smooth') => {
  const element =
    document.querySelector(CONTACT_HASH) ?? document.querySelector(LEGACY_CALENDLY_HASH);

  if (!element) return false;

  const top = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - CONTACT_SCROLL_OFFSET,
  );

  window.scrollTo({ top, behavior });
  return true;
};

export const isLegacyContactHref = (href: string) =>
  href === LEGACY_CALENDLY_HASH || href === LEGACY_CALENDLY_ROUTE;
