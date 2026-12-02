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
import { localizePath, useCopy, useLang } from '@/i18n';

const copy = {
  en: {
    title: 'But first, cookies',
    intro:
      "We use essential cookies to keep Polped running. We'd also like to use optional cookies to measure website traffic and improve your experience, but only if you accept. Learn more about your choices in our",
    privacy: 'Privacy Policy',
    acceptAll: 'Accept all',
    reject: 'Reject non-essential',
    manage: 'Manage preferences',
    settings: 'Cookie settings',
    dialogTitle: 'Manage your preferences',
    dialogDesc:
      'Choose which optional cookies Polped can use. Necessary cookies stay enabled so the website works properly.',
    necessaryTitle: 'Necessary cookies',
    necessaryDesc: 'Required for core navigation, security and form handling. These are always on.',
    alwaysOn: 'Always on',
    analyticsTitle: 'Analytics cookies',
    analyticsDesc: 'Helps Polped understand visits and page performance through Google Analytics 4.',
    analyticsAria: 'Enable analytics cookies',
    marketingTitle: 'Marketing cookies',
    marketingDesc:
      'Reserved for future Google Ads and remarketing activity. You can keep this off for now if you only want analytics.',
    marketingAria: 'Enable marketing cookies',
    save: 'Save preferences',
  },
  pt: {
    title: 'Antes de mais, cookies',
    intro:
      'Usamos cookies essenciais para o site da Polped funcionar. Gostaríamos também de usar cookies opcionais para medir o tráfego e melhorar a sua experiência, mas só se aceitar. Saiba mais sobre as suas opções na nossa',
    privacy: 'Política de Privacidade',
    acceptAll: 'Aceitar todos',
    reject: 'Rejeitar não essenciais',
    manage: 'Gerir preferências',
    settings: 'Definições de cookies',
    dialogTitle: 'Gerir as suas preferências',
    dialogDesc:
      'Escolha que cookies opcionais a Polped pode usar. Os cookies necessários ficam sempre ativos para o site funcionar corretamente.',
    necessaryTitle: 'Cookies necessários',
    necessaryDesc: 'Necessários para a navegação, a segurança e o envio de formulários. Estão sempre ativos.',
    alwaysOn: 'Sempre ativos',
    analyticsTitle: 'Cookies de análise',
    analyticsDesc: 'Ajudam a Polped a perceber as visitas e o desempenho das páginas através do Google Analytics 4.',
    analyticsAria: 'Ativar cookies de análise',
    marketingTitle: 'Cookies de marketing',
    marketingDesc:
      'Reservados para futuras campanhas Google Ads e remarketing. Pode mantê-los desligados se só quiser permitir a análise.',
    marketingAria: 'Ativar cookies de marketing',
    save: 'Guardar preferências',
  },
};

const CookieConsentBanner = () => {
  const t = useCopy(copy);
  const lang = useLang();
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
          <div className="mx-auto max-w-[120rem] rounded-[1.35rem] bg-[#cfe0fb] px-5 py-3 shadow-[0_-8px_24px_rgba(41,79,145,0.07)] backdrop-blur-md sm:px-8 sm:py-4">
            <div className="max-w-[110rem] space-y-3">
              <div className="space-y-1.5">
                <h2 className="flex items-center gap-2 text-xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]">
                  <ShieldCheck className="h-4 w-4 text-primary/80" />
                  {t.title}
                </h2>
                <p className="max-w-6xl text-sm leading-6 text-slate-700 sm:text-[0.98rem]">
                  {t.intro}{' '}
                  <Link to={localizePath('/privacy', lang)} className="font-medium text-slate-800 underline underline-offset-4 hover:text-primary">
                    {t.privacy}
                  </Link>
                  .
                </p>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
                <Button
                  onClick={acceptAll}
                  className="h-auto min-h-[2.65rem] rounded-2xl border border-black/10 bg-[#e8f0fd] px-3 py-2.5 whitespace-normal text-center text-[11px] leading-tight font-semibold text-foreground shadow-none hover:bg-[#dce9fd] sm:min-h-[2.85rem] sm:px-5 sm:text-sm"
                >
                  {t.acceptAll}
                </Button>
                <Button
                  variant="ghost"
                  onClick={rejectNonEssential}
                  className="h-auto min-h-[2.65rem] rounded-2xl px-2 py-2.5 whitespace-normal text-center text-[11px] leading-tight font-semibold text-foreground hover:bg-[#dce9fd]/70 sm:min-h-[2.85rem] sm:px-4 sm:text-sm"
                >
                  {t.reject}
                </Button>
                <Button
                  variant="ghost"
                  onClick={openPreferences}
                  className="h-auto min-h-[2.65rem] rounded-2xl px-2 py-2.5 whitespace-normal text-center text-[11px] leading-tight font-semibold text-foreground hover:bg-[#dce9fd]/70 sm:min-h-[2.85rem] sm:px-4 sm:text-sm"
                >
                  {t.manage}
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
                {t.settings}
              </div>
              <div className="space-y-2">
                <DialogTitle className="text-2xl font-semibold tracking-tight text-foreground">
                  {t.dialogTitle}
                </DialogTitle>
                <DialogDescription className="text-sm leading-7 text-muted-foreground sm:text-base">
                  {t.dialogDesc}
                </DialogDescription>
              </div>
            </DialogHeader>
          </div>

          <div className="space-y-4 px-5 py-5 sm:px-6">
            <div className="rounded-[1.5rem] border border-border/75 bg-secondary/30 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">{t.necessaryTitle}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {t.necessaryDesc}
                  </p>
                </div>
                <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  {t.alwaysOn}
                </span>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-border/75 bg-background/80 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">{t.analyticsTitle}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {t.analyticsDesc}
                  </p>
                </div>
                <Switch
                  checked={draftPreferences.analytics}
                  onCheckedChange={setAnalyticsPreference}
                  aria-label={t.analyticsAria}
                />
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-border/75 bg-background/80 p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-foreground">{t.marketingTitle}</h3>
                  <p className="text-sm leading-6 text-muted-foreground">
                    {t.marketingDesc}
                  </p>
                </div>
                <Switch
                  checked={draftPreferences.marketing}
                  onCheckedChange={setMarketingPreference}
                  aria-label={t.marketingAria}
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 border-t border-border/70 px-5 py-5 sm:flex-row sm:justify-between sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="outline" onClick={rejectNonEssential}>
                {t.reject}
              </Button>
              <Button variant="secondary" onClick={acceptAll}>
                {t.acceptAll}
              </Button>
            </div>
            <Button onClick={savePreferences}>{t.save}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default CookieConsentBanner;
