import { scrollToSelectorWithOffset } from '@/utils/scroll';

export const CONTACT_HASH = '#contact';
export const CONTACT_ROUTE = '/#contact';
const LEGACY_CALENDLY_HASH = '#calendly';
const LEGACY_CALENDLY_ROUTE = '/#calendly';

export const normalizeContactHref = (href: string) => {
  if (href === '/contact') return CONTACT_ROUTE;
  if (href === '/#contact') return CONTACT_ROUTE;
  if (href === LEGACY_CALENDLY_HASH) return CONTACT_HASH;
  if (href === LEGACY_CALENDLY_ROUTE) return CONTACT_ROUTE;
  return href;
};

const CONTACT_FORM_SELECTOR = '#contact-form';

export const scrollToContactSection = (behavior: ScrollBehavior = 'smooth') => {
  return (
    scrollToSelectorWithOffset(CONTACT_FORM_SELECTOR, behavior) ||
    scrollToSelectorWithOffset(CONTACT_HASH, behavior) ||
    scrollToSelectorWithOffset(LEGACY_CALENDLY_HASH, behavior)
  );
};

export const isLegacyContactHref = (href: string) =>
  href === LEGACY_CALENDLY_HASH || href === LEGACY_CALENDLY_ROUTE;
