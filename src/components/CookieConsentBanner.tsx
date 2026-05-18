import { ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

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
          <div className="mx-auto max-w-[120rem] rounded-[1.35rem] border border-[#a9c2ec] bg-[#cfe0fb] px-5 py-5 shadow-[0_-8px_30px_rgba(41,79,145,0.08)] backdrop-blur-md sm:px-8 sm:py-6">
            <div className="max-w-[110rem] space-y-4">
              <div className="space-y-2.5">
                <div className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary/80">
                  <ShieldCheck className="h-4 w-4" />
                  Cookie notice
                </div>
                <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-[2rem]">
                  But first, cookies
                </h2>
                <p className="max-w-6xl text-base leading-8 text-slate-700 sm:text-[1.05rem]">
                  We use essential cookies to keep Polped running. We&apos;d also like to use
                  optional cookies to measure website traffic and improve your experience, but only
                  if you accept. Learn more about your choices in our{' '}
                  <Link to="/privacy" className="font-medium text-slate-800 underline underline-offset-4 hover:text-primary">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
                <Button
                  onClick={acceptAll}
                  className="h-auto min-h-[3.1rem] rounded-2xl border border-[#9eb7e2] bg-[#e8f0fd] px-4 py-3 text-center text-[11px] font-semibold text-foreground shadow-none hover:bg-[#dce9fd] sm:min-h-[3.35rem] sm:px-6 sm:text-sm"
                >
                  Accept all
                </Button>
                <Button
                  variant="ghost"
                  onClick={rejectNonEssential}
                  className="h-auto min-h-[3.1rem] rounded-2xl px-2 py-3 text-center text-[11px] font-semibold text-foreground hover:bg-[#dce9fd]/70 sm:min-h-[3.35rem] sm:px-4 sm:text-sm"
                >
                  Reject non-essential
                </Button>
                <Button
                  variant="ghost"
                  onClick={openPreferences}
                  className="h-auto min-h-[3.1rem] rounded-2xl px-2 py-3 text-center text-[11px] font-semibold text-foreground hover:bg-[#dce9fd]/70 sm:min-h-[3.35rem] sm:px-4 sm:text-sm"
                >
                  Manage preferences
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
