import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

import { useCookieConsent } from '@/components/CookieConsentProvider';
import { trackPageView } from '@/utils/analytics';

const CookieConsentRouteTracker = () => {
  const location = useLocation();
  const { preferences } = useCookieConsent();
  const lastTrackedPathRef = useRef<string | null>(null);

  useEffect(() => {
    if (!preferences.analytics) {
      lastTrackedPathRef.current = null;
      return;
    }

    const currentPath = `${location.pathname}${location.search}`;

    if (lastTrackedPathRef.current === currentPath) {
      return;
    }

    const timer = window.setTimeout(() => {
      trackPageView(currentPath);
      lastTrackedPathRef.current = currentPath;
    }, 80);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.search, preferences.analytics]);

  return null;
};

export default CookieConsentRouteTracker;
