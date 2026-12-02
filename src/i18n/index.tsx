import { useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

/**
 * Two-language setup: English lives at the root (/crm), Portuguese (Portugal)
 * under /pt (/pt/crm). The blog stays English-only.
 */
export type Lang = 'en' | 'pt';

export const PT_PREFIX = '/pt';
export const LANG_STORAGE_KEY = 'polped-lang';
export const SITE_URL = 'https://www.polped.com';

/** Paths that exist in English only. */
const ENGLISH_ONLY_PREFIXES = ['/blog', '/editorial-calendar'];

export const isEnglishOnlyPath = (path: string) =>
  ENGLISH_ONLY_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));

export const getLangFromPath = (pathname: string): Lang =>
  pathname === PT_PREFIX || pathname.startsWith(`${PT_PREFIX}/`) ? 'pt' : 'en';

/** Removes the /pt prefix: "/pt/crm" -> "/crm", "/pt" -> "/". */
export const stripLangPrefix = (pathname: string) => {
  if (getLangFromPath(pathname) !== 'pt') return pathname || '/';
  const rest = pathname.slice(PT_PREFIX.length);
  return rest === '' ? '/' : rest;
};

/**
 * Builds the path for a language. Accepts "/", "/crm", "/#contact", "#services".
 * English-only paths are returned unchanged.
 */
export const localizePath = (path: string, lang: Lang) => {
  const hashIndex = path.indexOf('#');
  const rawPath = hashIndex === -1 ? path : path.slice(0, hashIndex);
  const hash = hashIndex === -1 ? '' : path.slice(hashIndex);
  const basePath = stripLangPrefix(rawPath || '/');

  if (lang === 'en' || isEnglishOnlyPath(basePath)) {
    return `${basePath}${hash}`;
  }

  const localized = basePath === '/' ? PT_PREFIX : `${PT_PREFIX}${basePath}`;
  return `${localized}${hash}`;
};

/** Absolute URL of a page in a given language, for canonical/hreflang tags. */
export const absoluteUrl = (path: string, lang: Lang) => {
  const localized = localizePath(path, lang);
  return `${SITE_URL}${localized === '/' ? '' : localized}`;
};

export const getStoredLang = (): Lang | null => {
  try {
    const value = window.localStorage.getItem(LANG_STORAGE_KEY);
    return value === 'pt' || value === 'en' ? value : null;
  } catch {
    return null;
  }
};

export const storeLang = (lang: Lang) => {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Storage can be unavailable (private mode); the choice then lasts for this page only.
  }
};

const PORTUGAL_TIME_ZONES = ['Europe/Lisbon', 'Atlantic/Azores', 'Atlantic/Madeira'];

/** Best-effort guess that the visitor is in Portugal, without a server-side IP lookup. */
export const isLikelyPortugueseVisitor = () => {
  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (PORTUGAL_TIME_ZONES.includes(timeZone)) return true;
  } catch {
    // ignore
  }
  const languages = navigator.languages?.length ? navigator.languages : [navigator.language];
  return languages.some((language) => language?.toLowerCase() === 'pt-pt');
};

export const useLang = (): Lang => getLangFromPath(useLocation().pathname);

/** Current path without the language prefix, e.g. "/crm" on both /crm and /pt/crm. */
export const useBasePath = () => stripLangPrefix(useLocation().pathname);

/** navigate() that keeps the visitor in their current language. */
export const useLocalizedNavigate = () => {
  const navigate = useNavigate();
  const lang = useLang();
  return useCallback(
    (path: string, options?: { replace?: boolean }) => navigate(localizePath(path, lang), options),
    [navigate, lang],
  );
};

/** Picks the copy for the current language: const t = useCopy({ en: {...}, pt: {...} }). */
export const useCopy = <T,>(copy: Record<Lang, T>): T => copy[useLang()];
