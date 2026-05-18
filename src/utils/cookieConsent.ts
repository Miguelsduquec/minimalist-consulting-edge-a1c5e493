export const COOKIE_CONSENT_STORAGE_KEY = 'polped_cookie_consent';
export const COOKIE_CONSENT_VERSION = 1;
export const COOKIE_SETTINGS_EVENT = 'polped:open-cookie-settings';
export const COOKIE_CONSENT_EVENT = 'polped:cookie-consent';

export type ConsentSignal = 'granted' | 'denied';

export type CookiePreferences = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
};

export type ConsentModeState = {
  analytics_storage: ConsentSignal;
  ad_storage: ConsentSignal;
  ad_user_data: ConsentSignal;
  ad_personalization: ConsentSignal;
};

export type ConsentSource = 'accept_all' | 'reject_non_essential' | 'preferences_saved' | 'stored' | 'default';

export type StoredCookieConsent = {
  version: number;
  preferences: CookiePreferences;
  savedAt: string;
  source: Exclude<ConsentSource, 'default'>;
};

export type CookieConsentSnapshot = {
  hasChoice: boolean;
  preferences: CookiePreferences;
  consentMode: ConsentModeState;
  source: ConsentSource;
  updatedAt: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown> | unknown[]>;
    gtag?: (...args: unknown[]) => void;
    __polpedConsent?: CookieConsentSnapshot;
    __polpedConsentStorageKey?: string;
  }
}

export const DEFAULT_COOKIE_PREFERENCES: CookiePreferences = {
  necessary: true,
  analytics: false,
  marketing: false,
};

export const DENIED_CONSENT_STATE: ConsentModeState = {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
};

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const isBoolean = (value: unknown): value is boolean => typeof value === 'boolean';

const isValidStoredConsent = (value: unknown): value is StoredCookieConsent => {
  if (!isRecord(value)) {
    return false;
  }

  const preferences = value.preferences;

  return (
    value.version === COOKIE_CONSENT_VERSION &&
    typeof value.savedAt === 'string' &&
    typeof value.source === 'string' &&
    isRecord(preferences) &&
    preferences.necessary === true &&
    isBoolean(preferences.analytics) &&
    isBoolean(preferences.marketing)
  );
};

export const toConsentModeState = (preferences: CookiePreferences): ConsentModeState => ({
  analytics_storage: preferences.analytics ? 'granted' : 'denied',
  ad_storage: preferences.marketing ? 'granted' : 'denied',
  ad_user_data: preferences.marketing ? 'granted' : 'denied',
  ad_personalization: preferences.marketing ? 'granted' : 'denied',
});

const buildConsentSnapshot = (
  preferences: CookiePreferences,
  hasChoice: boolean,
  source: ConsentSource,
): CookieConsentSnapshot => ({
  hasChoice,
  preferences,
  consentMode: toConsentModeState(preferences),
  source,
  updatedAt: new Date().toISOString(),
});

export const setConsentSnapshot = (snapshot: CookieConsentSnapshot) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.__polpedConsent = snapshot;
  window.dispatchEvent(new CustomEvent(COOKIE_CONSENT_EVENT, { detail: snapshot }));

  if (import.meta.env.DEV) {
    console.info('[consent]', snapshot);
  }
};

export const syncDeniedConsentSnapshot = (source: ConsentSource = 'default') => {
  setConsentSnapshot(buildConsentSnapshot(DEFAULT_COOKIE_PREFERENCES, false, source));
};

export const readStoredCookieConsent = (): StoredCookieConsent | null => {
  if (typeof window === 'undefined') {
    return null;
  }

  try {
    const rawConsent = window.localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY);

    if (!rawConsent) {
      return null;
    }

    const parsedConsent = JSON.parse(rawConsent);
    return isValidStoredConsent(parsedConsent) ? parsedConsent : null;
  } catch {
    return null;
  }
};

export const createStoredCookieConsent = (
  preferences: CookiePreferences,
  source: Exclude<ConsentSource, 'default'>,
): StoredCookieConsent => ({
  version: COOKIE_CONSENT_VERSION,
  preferences: {
    necessary: true,
    analytics: preferences.analytics,
    marketing: preferences.marketing,
  },
  savedAt: new Date().toISOString(),
  source,
});

export const writeStoredCookieConsent = (consent: StoredCookieConsent) => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(consent));
};

export const clearStoredCookieConsent = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.localStorage.removeItem(COOKIE_CONSENT_STORAGE_KEY);
};

export const applyConsentMode = (
  preferences: CookiePreferences,
  options: {
    hasChoice?: boolean;
    source?: ConsentSource;
  } = {},
) => {
  if (typeof window === 'undefined') {
    return;
  }

  const consentMode = toConsentModeState(preferences);
  window.gtag?.('consent', 'update', consentMode);

  setConsentSnapshot(
    buildConsentSnapshot(
      preferences,
      options.hasChoice ?? true,
      options.source ?? 'preferences_saved',
    ),
  );
};

export const hasAnalyticsConsent = () =>
  typeof window !== 'undefined' && window.__polpedConsent?.preferences.analytics === true;

export const openCookieSettings = () => {
  if (typeof window === 'undefined') {
    return;
  }

  window.dispatchEvent(new CustomEvent(COOKIE_SETTINGS_EVENT));
};
