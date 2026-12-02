import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  getLangFromPath,
  getStoredLang,
  isEnglishOnlyPath,
  isLikelyPortugueseVisitor,
  localizePath,
  storeLang,
} from '@/i18n';

/**
 * On the first page of a visit:
 * - a visitor who chose a language before is sent to that version;
 * - otherwise a visitor who looks like they are in Portugal is sent to /pt.
 * Opening a /pt page directly counts as choosing Portuguese.
 * Also keeps <html lang> in sync with the current language.
 */
const LanguageRedirect = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const checked = useRef(false);
  const lang = getLangFromPath(location.pathname);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-PT' : 'en';
  }, [lang]);

  useEffect(() => {
    if (checked.current) return;
    checked.current = true;

    if (lang === 'pt') {
      storeLang('pt');
      return;
    }

    if (isEnglishOnlyPath(location.pathname)) return;

    const stored = getStoredLang();
    const wantsPortuguese = stored ? stored === 'pt' : isLikelyPortugueseVisitor();
    if (!wantsPortuguese) return;

    navigate(`${localizePath(location.pathname, 'pt')}${location.search}${location.hash}`, {
      replace: true,
    });
  }, [lang, location.hash, location.pathname, location.search, navigate]);

  return null;
};

export default LanguageRedirect;
