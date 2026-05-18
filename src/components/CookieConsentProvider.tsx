import React, { createContext, useContext, useEffect, useState } from 'react';

import {
  COOKIE_SETTINGS_EVENT,
  DEFAULT_COOKIE_PREFERENCES,
  applyConsentMode,
  createStoredCookieConsent,
  readStoredCookieConsent,
  syncDeniedConsentSnapshot,
  type ConsentSource,
  type CookiePreferences,
  type StoredCookieConsent,
  writeStoredCookieConsent,
} from '@/utils/cookieConsent';

type CookieConsentContextValue = {
  preferences: CookiePreferences;
  hasMadeChoice: boolean;
  isPreferencesOpen: boolean;
  draftPreferences: CookiePreferences;
  acceptAll: () => void;
  rejectNonEssential: () => void;
  openPreferences: () => void;
  closePreferences: () => void;
  setAnalyticsPreference: (enabled: boolean) => void;
  setMarketingPreference: (enabled: boolean) => void;
  savePreferences: () => void;
};

const CookieConsentContext = createContext<CookieConsentContextValue | null>(null);

const getInitialStoredConsent = () => readStoredCookieConsent();

const getInitialDraftPreferences = (): CookiePreferences =>
  getInitialStoredConsent()?.preferences ?? DEFAULT_COOKIE_PREFERENCES;

export const CookieConsentProvider = ({ children }: { children: React.ReactNode }) => {
  const [storedConsent, setStoredConsent] = useState<StoredCookieConsent | null>(getInitialStoredConsent);
  const [draftPreferences, setDraftPreferences] = useState<CookiePreferences>(getInitialDraftPreferences);
  const [isPreferencesOpen, setIsPreferencesOpen] = useState(false);

  const preferences = storedConsent?.preferences ?? DEFAULT_COOKIE_PREFERENCES;
  const hasMadeChoice = storedConsent !== null;

  useEffect(() => {
    const initialConsent = readStoredCookieConsent();

    if (initialConsent) {
      applyConsentMode(initialConsent.preferences, {
        hasChoice: true,
        source: initialConsent.source,
      });
      return;
    }

    syncDeniedConsentSnapshot('default');
  }, []);

  useEffect(() => {
    const handleOpenPreferences = () => {
      setDraftPreferences(storedConsent?.preferences ?? DEFAULT_COOKIE_PREFERENCES);
      setIsPreferencesOpen(true);
    };

    window.addEventListener(COOKIE_SETTINGS_EVENT, handleOpenPreferences);
    return () => window.removeEventListener(COOKIE_SETTINGS_EVENT, handleOpenPreferences);
  }, [storedConsent]);

  const commitConsent = (
    nextPreferences: CookiePreferences,
    source: Exclude<ConsentSource, 'default' | 'stored'>,
  ) => {
    const consentRecord = createStoredCookieConsent(nextPreferences, source);

    writeStoredCookieConsent(consentRecord);
    applyConsentMode(nextPreferences, { hasChoice: true, source });
    setStoredConsent(consentRecord);
    setDraftPreferences(nextPreferences);
    setIsPreferencesOpen(false);
  };

  const acceptAll = () =>
    commitConsent(
      {
        necessary: true,
        analytics: true,
        marketing: true,
      },
      'accept_all',
    );

  const rejectNonEssential = () =>
    commitConsent(
      {
        necessary: true,
        analytics: false,
        marketing: false,
      },
      'reject_non_essential',
    );

  const openPreferences = () => {
    setDraftPreferences(storedConsent?.preferences ?? DEFAULT_COOKIE_PREFERENCES);
    setIsPreferencesOpen(true);
  };

  const closePreferences = () => setIsPreferencesOpen(false);

  const savePreferences = () => {
    commitConsent(
      {
        necessary: true,
        analytics: draftPreferences.analytics,
        marketing: draftPreferences.marketing,
      },
      'preferences_saved',
    );
  };

  return (
    <CookieConsentContext.Provider
      value={{
        preferences,
        hasMadeChoice,
        isPreferencesOpen,
        draftPreferences,
        acceptAll,
        rejectNonEssential,
        openPreferences,
        closePreferences,
        setAnalyticsPreference: (enabled) =>
          setDraftPreferences((current) => ({ ...current, necessary: true, analytics: enabled })),
        setMarketingPreference: (enabled) =>
          setDraftPreferences((current) => ({ ...current, necessary: true, marketing: enabled })),
        savePreferences,
      }}
    >
      {children}
    </CookieConsentContext.Provider>
  );
};

export const useCookieConsent = () => {
  const context = useContext(CookieConsentContext);

  if (!context) {
    throw new Error('useCookieConsent must be used within CookieConsentProvider');
  }

  return context;
};
