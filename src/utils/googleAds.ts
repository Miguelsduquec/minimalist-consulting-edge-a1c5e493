import { GOOGLE_ADS_CONVERSION_LABELS, GOOGLE_ADS_ID } from '@/config/googleAds';
import { pushDataLayerEvent } from '@/utils/analytics';

type ConversionKind = keyof typeof GOOGLE_ADS_CONVERSION_LABELS;

let initialised = false;

/**
 * Loads the Google Ads tag configuration. gtag and the Consent Mode defaults are set up in
 * index.html, so Google Ads only stores cookies once the visitor accepts marketing cookies;
 * before that, Consent Mode sends cookieless signals only.
 */
export const initGoogleAds = () => {
  if (initialised || !GOOGLE_ADS_ID || typeof window === 'undefined' || !window.gtag) return;
  initialised = true;
  window.gtag('config', GOOGLE_ADS_ID);
};

export const trackAdsConversion = (kind: ConversionKind, options: { transactionId?: string } = {}) => {
  const label = GOOGLE_ADS_CONVERSION_LABELS[kind];
  if (!GOOGLE_ADS_ID || !label || typeof window === 'undefined' || !window.gtag) return;

  window.gtag('event', 'conversion', {
    send_to: `${GOOGLE_ADS_ID}/${label}`,
    ...(options.transactionId ? { transaction_id: options.transactionId } : {}),
  });
};

/** Tracks clicks on any tel: or mailto: link on the site. */
export const listenForContactLinkClicks = () => {
  if (typeof document === 'undefined') return;

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a[href^="tel:"], a[href^="mailto:"]');
    if (!link) return;

    const href = link.getAttribute('href') ?? '';
    const isPhone = href.startsWith('tel:');
    pushDataLayerEvent(isPhone ? 'phone_click' : 'email_click', {
      link_url: href,
      page_path: window.location.pathname,
    });
    trackAdsConversion(isPhone ? 'phoneClick' : 'emailClick');
  });
};
