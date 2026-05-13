type AnalyticsValue = string | number | boolean | null | undefined;

type AnalyticsPayload = Record<string, AnalyticsValue>;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

const sanitizePayload = (payload: AnalyticsPayload) =>
  Object.fromEntries(Object.entries(payload).filter(([, value]) => value !== undefined));

export const trackEvent = (eventName: string, payload: AnalyticsPayload = {}) => {
  if (typeof window === 'undefined') {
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
