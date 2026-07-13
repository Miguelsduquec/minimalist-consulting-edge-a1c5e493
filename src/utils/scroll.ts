const getNavbarOffset = () => {
  if (typeof window === 'undefined') {
    return 112;
  }

  const navbar = document.querySelector('nav');
  const navbarHeight = navbar?.getBoundingClientRect().height ?? 96;
  const breathingRoom = window.innerWidth >= 1024 ? 20 : 14;

  return navbarHeight + breathingRoom;
};

export const scrollToSelectorWithOffset = (
  selector: string,
  behavior: ScrollBehavior = 'smooth',
) => {
  if (typeof window === 'undefined') {
    return false;
  }

  const element = document.querySelector(selector);

  if (!element) {
    return false;
  }

  const top = Math.max(
    0,
    element.getBoundingClientRect().top + window.scrollY - getNavbarOffset(),
  );

  window.scrollTo({ top, behavior });
  return true;
};
