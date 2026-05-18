import { ShieldCheck } from 'lucide-react';

import { useCookieConsent } from '@/components/CookieConsentProvider';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';

const CookieConsentBanner = () => {
  const {
    hasMadeChoice,
    isPreferencesOpen,
    draftPreferences,
    acceptAll,
    rejectNonEssential,
    openPreferences,
    closePreferences,
    savePreferences,
    setAnalyticsPreference,
    setMarketingPreference,
  } = useCookieConsent();

  return (
    <>
      {!hasMadeChoice && (
        <div className="fixed inset-x-0 bottom-0 z-50 px-4 pb-4 pt-2 sm:px-6 sm:pb-5 lg:px-8">
          <div className="surface-panel-strong mx-auto max-w-6xl rounded-[1.75rem] border border-border/90 px-4 py-4 sm:px-5 sm:py-4.5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-3xl space-y-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Cookie choices
                </div>
                <div className="space-y-1.5">
                  <h2 className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
                    Privacy controls for analytics
                  </h2>
                  <p className="text-sm leading-6 text-muted-foreground sm:text-[0.95rem]">
                    We use cookies to measure website traffic and improve your experience. You can
                    accept, reject, or manage your preferences.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 lg:min-w-[26rem] lg:max-w-[28rem]">
                <Button
                  variant="outline"
                  onClick={rejectNonEssential}
                  className="h-auto min-h-[2.75rem] whitespace-normal px-2 py-2 text-center text-[11px] leading-tight sm:text-sm"
                >
                  Reject non-essential
                </Button>
                <Button
                  variant="secondary"
                  onClick={openPreferences}
                  className="h-auto min-h-[2.75rem] whitespace-normal px-2 py-2 text-center text-[11px] leading-tight sm:text-sm"
                >
                  Manage preferences
                </Button>
                <Button
                  onClick={acceptAll}
                  className="h-auto min-h-[2.75rem] whitespace-normal px-2 py-2 text-center text-[11px] leading-tight sm:text-sm"
                >
                  Accept all
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <Dialog
        open={isPreferencesOpen}
        onOpenChange={(nextOpen) => {
          if (nextOpen) {
            openPreferences();
            return;
          }

          closePreferences();
        }}
      >
        <DialogContent className="w-[calc(100%-1.5rem)] max-w-2xl rounded-[1.75rem] border border-border/80 bg-background/95 p-0 shadow-2xl backdrop-blur-xl">
          <div className="border-b border-border/70 px-5 py-5 sm:px-6">
            <DialogHeader className="space-y-3 text-left">
              <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border/80 bg-secondary/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary">
                <ShieldCheck className="h-3.5 w-3.5" />
                Cookie settings
              </div>
              <div className="space-y-2">
                <DialogTitle className="text-2xl font-semibold tracking-tight text-foreground">
                  Manage your preferences
                </DialogTitle>
                <DialogDescription className="text-sm leading-7 text-muted-foreground sm:text-base">
                  Choose which optional cookies Polped can use. Necessary cookies stay enabled so
                  the website works properly.
                </DialogDescription>
              </div>
            </DialogHeader>
          </div>

          <div className="space-y-4 px-5 py-5 sm:px-6">
            <div className="rounded-[1.5rem] border border-border/75 bg-secondary/30 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">Necessary cookies</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Required for core navigation, security and form handling. These are always on.
                  </p>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Always on
                </span>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-border/75 bg-background/80 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">Analytics cookies</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Helps Polped understand visits and page performance through Google Analytics 4.
                  </p>
                </div>
                <Switch
                  checked={draftPreferences.analytics}
                  onCheckedChange={setAnalyticsPreference}
                  aria-label="Enable analytics cookies"
                />
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-border/75 bg-background/80 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">Marketing cookies</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Reserved for future Google Ads and remarketing activity. You can keep this off
                    for now if you only want analytics.
                  </p>
                </div>
                <Switch
                  checked={draftPreferences.marketing}
                  onCheckedChange={setMarketingPreference}
                  aria-label="Enable marketing cookies"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 border-t border-border/70 px-5 py-5 sm:flex-row sm:justify-between sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={rejectNonEssential}>
                Reject non-essential
              </Button>
              <Button variant="secondary" onClick={acceptAll}>
                Accept all
              </Button>
            </div>
            <Button onClick={savePreferences}>Save preferences</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsentBanner;
