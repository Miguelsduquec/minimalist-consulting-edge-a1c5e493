type AnalyticsValue = string | number | boolean | null | undefined;

type AnalyticsPayload = Record<string, AnalyticsValue>;

import { hasAnalyticsConsent } from '@/utils/cookieConsent';

const sanitizePayload = (payload: AnalyticsPayload) =>
  Object.fromEntries(Object.entries(payload).filter(([, value]) => value !== undefined));

export const pushDataLayerEvent = (eventName: string, payload: AnalyticsPayload = {}) => {
  if (typeof window === 'undefined') {
    return;
  }

  const cleanPayload = sanitizePayload(payload);
  const event = { event: eventName, ...cleanPayload };

  window.dataLayer?.push(event);
  window.dispatchEvent(new CustomEvent('polped:datalayer', { detail: event }));

  if (import.meta.env.DEV) {
    console.info('[dataLayer]', event);
  }
};

export const trackEvent = (eventName: string, payload: AnalyticsPayload = {}) => {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) {
    return;
  }

  const cleanPayload = sanitizePayload(payload);
  const event = { event: eventName, ...cleanPayload };

  window.dataLayer?.push(event);
  window.gtag?.('event', eventName, cleanPayload);
  window.dispatchEvent(new CustomEvent('polped:analytics', { detail: event }));

  if (import.meta.env.DEV) {
    console.info('[analytics]', event);
  }
};

export const trackPageView = (pagePath: string) => {
  if (typeof window === 'undefined' || !hasAnalyticsConsent()) {
    return;
  }

  const payload = sanitizePayload({
    page_path: pagePath,
    page_location: window.location.href,
    page_title: document.title,
  });
  const event = { event: 'page_view', ...payload };

  window.dataLayer?.push(event);
  window.gtag?.('event', 'page_view', payload);
  window.dispatchEvent(new CustomEvent('polped:analytics', { detail: event }));

  if (import.meta.env.DEV) {
    console.info('[analytics]', event);
  }
};
