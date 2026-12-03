import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  SendHorizonal,
  ShieldCheck,
} from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import { pushDataLayerEvent } from '@/utils/analytics';
import { trackAdsConversion } from '@/utils/googleAds';
import { CONTACT_HASH } from '@/utils/contact';
import { useCopy, useLang } from '@/i18n';

const SOLUTION_LABELS_PT: Record<(typeof SOLUTIONS)[number], string> = {
  'Microsoft Dynamics 365': 'Microsoft Dynamics 365',
  'Power Platform / Power Apps': 'Power Platform / Power Apps',
  'Dynamics 365': 'Dynamics 365',
  'Azure Integrations': 'Integrações Azure',
  'Intelligent Automation': 'Automação inteligente',
  'Business Process Optimisation': 'Otimização de processos',
  Other: 'Outro',
};

const copy = {
  en: {
    nameTitle: 'Add your name',
    nameDesc: 'Please enter the name of the person we should reply to.',
    messageTitle: 'Add a bit more context',
    messageDesc: 'Please share a little more detail so the Polped team can help properly.',
    solutionTitle: 'Select a solution',
    solutionDesc: 'Please choose the solution area that best matches your enquiry.',
    notSentTitle: 'Message not sent',
    notSentDesc:
      'We could not send your enquiry right now. Please try again in a moment or contact Polped directly by phone or email.',
    sentToastTitle: 'Message sent',
    sentTitle: 'Contact request sent',
    sentDesc: 'Your enquiry has been sent to Polped team. We will contact you shortly.',
    connectionTitle: 'Connection error',
    connectionDesc: 'We could not reach the contact service right now. Please try again in a moment.',
    eyebrow: 'Contact',
    heading: "Let's talk",
    intro:
      'Tell us what you want to improve and we will point you to the right Dynamics 365, Power Platform or automation path for your operation.',
    office: 'Office',
    phone: 'Phone',
    email: 'Email',
    linkedin: 'Follow Polped on LinkedIn',
    confidentialTitle: 'Handled confidentially',
    confidentialDesc:
      'Your message is sent directly to the Polped team and handled with care. We only use these details to reply to your enquiry.',
    formEyebrow: 'Start a conversation',
    formHeading: 'Tell us what you need',
    formIntro: 'Share a few details below and the Polped team will receive your enquiry directly by email.',
    nameLabel: 'Name *',
    namePlaceholder: 'Your name',
    emailLabel: 'Email *',
    emailPlaceholder: 'you@company.com',
    phoneLabel: 'Phone',
    solutionLabel: 'Solution *',
    solutionPlaceholder: 'Select a solution',
    messageLabel: 'Message *',
    messagePlaceholder: 'Briefly describe your challenge, project or automation goal.',
    sentTo: 'Messages are sent to',
    sending: 'Sending...',
    send: 'Send message',
    addressCity: '1250-096 Lisbon, Portugal',
  },
  pt: {
    nameTitle: 'Indique o seu nome',
    nameDesc: 'Escreva o nome da pessoa a quem devemos responder.',
    messageTitle: 'Dê-nos um pouco mais de contexto',
    messageDesc: 'Partilhe mais alguns detalhes para que a equipa Polped possa ajudar da melhor forma.',
    solutionTitle: 'Escolha uma solução',
    solutionDesc: 'Escolha a área que melhor corresponde ao seu pedido.',
    notSentTitle: 'Mensagem não enviada',
    notSentDesc:
      'Não foi possível enviar o seu pedido. Tente novamente dentro de momentos ou contacte a Polped por telefone ou email.',
    sentToastTitle: 'Mensagem enviada',
    sentTitle: 'Pedido de contacto enviado',
    sentDesc: 'O seu pedido foi enviado à equipa Polped. Entraremos em contacto em breve.',
    connectionTitle: 'Erro de ligação',
    connectionDesc: 'Não foi possível contactar o serviço de envio. Tente novamente dentro de momentos.',
    eyebrow: 'Contacto',
    heading: 'Vamos conversar',
    intro:
      'Diga-nos o que quer melhorar e indicamos-lhe o caminho certo em Dynamics 365, Power Platform ou automação para a sua operação.',
    office: 'Escritório',
    phone: 'Telefone',
    email: 'Email',
    linkedin: 'Seguir a Polped no LinkedIn',
    confidentialTitle: 'Tratado com confidencialidade',
    confidentialDesc:
      'A sua mensagem é enviada diretamente à equipa Polped e tratada com cuidado. Só usamos estes dados para responder ao seu pedido.',
    formEyebrow: 'Inicie uma conversa',
    formHeading: 'Diga-nos do que precisa',
    formIntro: 'Partilhe alguns detalhes abaixo e a equipa Polped recebe o seu pedido diretamente por email.',
    nameLabel: 'Nome *',
    namePlaceholder: 'O seu nome',
    emailLabel: 'Email *',
    emailPlaceholder: 'nome@empresa.pt',
    phoneLabel: 'Telefone',
    solutionLabel: 'Solução *',
    solutionPlaceholder: 'Escolha uma solução',
    messageLabel: 'Mensagem *',
    messagePlaceholder: 'Descreva brevemente o seu desafio, projeto ou objetivo de automação.',
    sentTo: 'As mensagens são enviadas para',
    sending: 'A enviar...',
    send: 'Enviar mensagem',
    addressCity: '1250-096 Lisboa, Portugal',
  },
};

const CONTACT_EMAIL = 'info@polped.com';
const CONTACT_PHONE = '+351 914 394 752';
const CONTACT_PHONE_HREF = 'tel:+351914394752';
const CONTACT_LINKEDIN = 'https://www.linkedin.com/company/polped';
const OFFICE_ADDRESS_LINES = ['R. Dom Pedro V 70', '1250-096 Lisbon, Portugal'];
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=R.+Dom+Pedro+V+70,+1250-096+Lisbon,+Portugal';

const SOLUTIONS = [
  'Microsoft Dynamics 365',
  'Power Platform / Power Apps',
  'Dynamics 365',
  'Azure Integrations',
  'Intelligent Automation',
  'Business Process Optimisation',
  'Other',
] as const;

type ContactFormData = {
  name: string;
  email: string;
  phone: string;
  solution: string;
  message: string;
  referralCode: string;
};

type SubmissionFeedback = {
  tone: 'success' | 'error';
  title: string;
  description: string;
  reference?: string;
} | null;

const INITIAL_FORM_DATA: ContactFormData = {
  name: '',
  email: '',
  phone: '',
  solution: '',
  message: '',
  referralCode: '',
};

const normalizeFormData = (formData: ContactFormData): ContactFormData => ({
  name: formData.name.trim(),
  email: formData.email.trim(),
  phone: formData.phone.trim(),
  solution: formData.solution.trim(),
  message: formData.message.trim(),
  referralCode: formData.referralCode.trim(),
});

const CTA = () => {
  const t = useCopy(copy);
  const lang = useLang();
  const [formData, setFormData] = useState<ContactFormData>(INITIAL_FORM_DATA);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFeedback, setSubmissionFeedback] = useState<SubmissionFeedback>(null);

  const handleFieldChange =
    (field: keyof ContactFormData) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (submissionFeedback) {
        setSubmissionFeedback(null);
      }
      setFormData((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedFormData = normalizeFormData(formData);

    if (normalizedFormData.name.length < 2) {
      toast({
        title: t.nameTitle,
        description: t.nameDesc,
      });
      return;
    }

    if (normalizedFormData.message.length < 10) {
      toast({
        title: t.messageTitle,
        description: t.messageDesc,
      });
      return;
    }

    if (!normalizedFormData.solution) {
      toast({
        title: t.solutionTitle,
        description: t.solutionDesc,
      });
      return;
    }

    setIsSubmitting(true);
    setSubmissionFeedback(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(normalizedFormData),
      });

      if (!response.ok) {
        const payload = (await response.json().catch(() => null)) as { message?: string } | null;

        const errorDescription = (lang === 'en' && payload?.message) || t.notSentDesc;
        toast({
          title: t.notSentTitle,
          description: errorDescription,
          variant: 'destructive',
        });
        setSubmissionFeedback({
          tone: 'error',
          title: t.notSentTitle,
          description: errorDescription,
        });
        return;
      }

      const payload = (await response.json().catch(() => null)) as
        | { submissionReference?: string }
        | null;
      const submissionReference = payload?.submissionReference;

      pushDataLayerEvent('lead_form_submitted', {
        form_name: 'contact_form',
        form_location: CONTACT_HASH.slice(1),
        lead_type: 'contact_request',
        solution: normalizedFormData.solution,
        submission_reference: submissionReference,
      });
      trackAdsConversion('lead', { transactionId: submissionReference });

      toast({
        title: t.sentToastTitle,
        description: t.sentDesc,
      });
      setSubmissionFeedback({
        tone: 'success',
        title: t.sentTitle,
        description: t.sentDesc,
        reference: submissionReference,
      });
      setFormData(INITIAL_FORM_DATA);
    } catch {
      toast({
        title: t.connectionTitle,
        description: t.connectionDesc,
        variant: 'destructive',
      });
      setSubmissionFeedback({
        tone: 'error',
        title: t.connectionTitle,
        description: t.connectionDesc,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id={CONTACT_HASH.slice(1)}
      className="relative scroll-mt-32 overflow-hidden border-y border-border/70 px-3 py-7 sm:px-6 sm:py-14 lg:px-8 lg:py-8"
    >
      <div className="absolute inset-0 bg-gradient-subtle opacity-70" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,hsl(var(--primary)/0.1),transparent_28%),radial-gradient(circle_at_bottom_right,hsl(var(--accent)/0.08),transparent_24%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-4 lg:grid-cols-[0.92fr_1.08fr] xl:gap-6">
          <div className="surface-panel relative overflow-hidden rounded-[1.5rem] px-4 py-5 sm:rounded-[2rem] sm:px-8 sm:py-9 lg:px-7 lg:py-6">
            <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary/10 to-transparent" />
            <div className="absolute -left-16 top-8 h-40 w-40 rounded-full bg-primary/12 blur-3xl" />
            <div className="absolute bottom-0 left-1/3 h-44 w-44 rounded-full bg-accent/12 blur-3xl" />
            <div className="absolute inset-x-0 bottom-0 h-64 bg-[radial-gradient(circle,hsl(var(--primary)/0.08)_1px,transparent_1px)] [background-size:18px_18px] opacity-45" />

            <div className="relative flex h-full flex-col">
              <div className="space-y-3 lg:space-y-3">
                <p className="text-sm font-semibold text-primary">
                  {t.eyebrow}
                </p>
                <div className="space-y-2.5 lg:space-y-2.5">
                  <h2 className="text-[2rem] font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.1rem]">
                    {t.heading}
                  </h2>
                  <p className="max-w-xl text-sm leading-5.5 text-muted-foreground sm:text-lg sm:leading-7 lg:text-[1.02rem]">
                    {t.intro}
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 sm:mt-8 sm:space-y-3 lg:mt-6">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-start gap-3 rounded-[1.1rem] border border-border/75 bg-background/85 px-3 py-3 transition-colors hover:border-primary/30 hover:bg-background sm:gap-4 sm:rounded-[1.5rem] sm:px-4 sm:py-4 lg:gap-3 lg:px-3.5 lg:py-3.5"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-11 sm:w-11">
                    <MapPin className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0 space-y-1">
                    <span className="block text-xs font-medium text-muted-foreground sm:text-sm">
                      {t.office}
                    </span>
                    <span className="block text-sm font-medium text-foreground sm:text-base">
                      {OFFICE_ADDRESS_LINES[0]}
                    </span>
                    <span className="block text-xs leading-5 text-muted-foreground sm:text-sm">
                      {t.addressCity}
                    </span>
                  </span>
                </a>

                <a
                  href={CONTACT_PHONE_HREF}
                  className="group flex items-start gap-3 rounded-[1.1rem] border border-border/75 bg-background/85 px-3 py-3 transition-colors hover:border-primary/30 hover:bg-background sm:gap-4 sm:rounded-[1.5rem] sm:px-4 sm:py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-11 sm:w-11">
                    <Phone className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0 space-y-1">
                    <span className="block text-xs font-medium text-muted-foreground sm:text-sm">
                      {t.phone}
                    </span>
                    <span className="block text-sm font-medium text-foreground sm:text-base">{CONTACT_PHONE}</span>
                  </span>
                </a>

                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex items-start gap-3 rounded-[1.1rem] border border-border/75 bg-background/85 px-3 py-3 transition-colors hover:border-primary/30 hover:bg-background sm:gap-4 sm:rounded-[1.5rem] sm:px-4 sm:py-4"
                >
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary sm:h-11 sm:w-11">
                    <Mail className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <span className="min-w-0 space-y-1">
                    <span className="block text-xs font-medium text-muted-foreground sm:text-sm">
                      {t.email}
                    </span>
                    <span className="block break-all text-sm font-medium text-foreground sm:text-base">
                      {CONTACT_EMAIL}
                    </span>
                  </span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3 lg:mt-6">
                <Button asChild variant="outline" className="h-11 w-full rounded-full px-4 text-sm sm:w-auto lg:h-11">
                  <a href={CONTACT_LINKEDIN} target="_blank" rel="noreferrer">
                    <Linkedin className="h-4 w-4" />
                    {t.linkedin}
                  </a>
                </Button>
              </div>

              <div className="mt-auto pt-5 sm:pt-8 lg:pt-6">
                <div className="rounded-[1.1rem] border border-primary/12 bg-background/72 px-3 py-3 sm:rounded-[1.5rem] sm:px-4 sm:py-4 lg:px-3.5 lg:py-3.5">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div className="space-y-1.5">
                      <p className="text-sm font-semibold text-foreground">{t.confidentialTitle}</p>
                      <p className="text-sm leading-6 text-muted-foreground">
                        {t.confidentialDesc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            id="contact-form"
            className="surface-panel-strong scroll-mt-28 rounded-[1.5rem] px-4 py-5 sm:rounded-[2rem] sm:px-8 sm:py-9 lg:px-7 lg:py-6"
          >
            <div className="mb-5 space-y-2.5 lg:mb-5 lg:space-y-2.5">
              <p className="text-sm font-semibold text-primary">
                {t.formEyebrow}
              </p>
              <h3 className="text-[1.75rem] font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.8rem]">
                {t.formHeading}
              </h3>
              <p className="max-w-2xl text-sm leading-5.5 text-muted-foreground sm:text-base sm:leading-7 lg:text-[1.02rem]">
                {t.formIntro}
              </p>
            </div>

            <form className="space-y-4 lg:space-y-4" onSubmit={handleSubmit}>
              <div
                aria-hidden="true"
                className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
              >
                <Label htmlFor="contact-referral-code">Referral code</Label>
                <Input
                  id="contact-referral-code"
                  name="referral_code"
                  tabIndex={-1}
                  autoComplete="new-password"
                  data-1p-ignore="true"
                  data-lpignore="true"
                  value={formData.referralCode}
                  onChange={handleFieldChange('referralCode')}
                />
              </div>

              <div className="grid gap-3 md:grid-cols-2 lg:gap-4">
                <div className="space-y-2 lg:space-y-2">
                  <Label htmlFor="contact-name">{t.nameLabel}</Label>
                  <Input
                    id="contact-name"
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleFieldChange('name')}
                    placeholder={t.namePlaceholder}
                    required
                    className="h-11 rounded-xl border-border/85 bg-background/85 lg:h-11 lg:rounded-2xl"
                  />
                </div>

                <div className="space-y-2 lg:space-y-2">
                  <Label htmlFor="contact-email">{t.emailLabel}</Label>
                  <Input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleFieldChange('email')}
                    placeholder={t.emailPlaceholder}
                    required
                    maxLength={160}
                    className="h-11 rounded-xl border-border/85 bg-background/85 lg:h-11 lg:rounded-2xl"
                  />
                </div>

                <div className="space-y-2 lg:space-y-2">
                  <Label htmlFor="contact-phone">{t.phoneLabel}</Label>
                  <Input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={handleFieldChange('phone')}
                    placeholder="+351 ..."
                    maxLength={40}
                    className="h-11 rounded-xl border-border/85 bg-background/85 lg:h-11 lg:rounded-2xl"
                  />
                </div>

                <div className="space-y-2 lg:space-y-2">
                  <Label htmlFor="contact-solution">{t.solutionLabel}</Label>
                  <Select
                    value={formData.solution}
                    onValueChange={(value) => {
                      if (submissionFeedback) {
                        setSubmissionFeedback(null);
                      }

                      setFormData((current) => ({ ...current, solution: value }));
                    }}
                  >
                    <SelectTrigger
                      id="contact-solution"
                      className="h-11 rounded-xl border-border/85 bg-background/85 text-left lg:h-11 lg:rounded-2xl"
                    >
                      <SelectValue placeholder={t.solutionPlaceholder} />
                    </SelectTrigger>
                    <SelectContent>
                      {SOLUTIONS.map((solution) => (
                        <SelectItem key={solution} value={solution}>
                          {lang === 'pt' ? SOLUTION_LABELS_PT[solution] : solution}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2 lg:space-y-2">
                <Label htmlFor="contact-message">{t.messageLabel}</Label>
                <Textarea
                  id="contact-message"
                  value={formData.message}
                  onChange={handleFieldChange('message')}
                  placeholder={t.messagePlaceholder}
                  required
                  maxLength={3000}
                  className="min-h-[9rem] rounded-[1rem] border-border/85 bg-background/85 px-3.5 py-2.5 text-base sm:min-h-[14rem] sm:rounded-[1.5rem] sm:px-4 sm:py-3 lg:min-h-[9.5rem]"
                />
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:gap-3">
                <p className="max-w-xl text-sm leading-5.5 text-muted-foreground">
                  {t.sentTo} <span className="font-medium text-foreground">{CONTACT_EMAIL}</span>.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting}
                  className="h-12 w-full rounded-full px-6 text-base sm:w-auto sm:min-w-[14rem] lg:h-12"
                >
                  {isSubmitting ? t.sending : t.send}
                  <SendHorizonal className="h-4 w-4" />
                </Button>
              </div>

              {submissionFeedback ? (
                <div
                  aria-live="polite"
                  className={`flex items-start gap-3 rounded-[1.25rem] border px-4 py-4 text-sm shadow-sm ${
                    submissionFeedback.tone === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                      submissionFeedback.tone === 'success'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-red-100 text-red-700'
                    }`}
                  >
                    {submissionFeedback.tone === 'success' ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <AlertCircle className="h-4 w-4" />
                    )}
                  </span>
                  <div className="space-y-1">
                    <p className="font-semibold">{submissionFeedback.title}</p>
                    <p className="leading-6 opacity-90">{submissionFeedback.description}</p>
                  </div>
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
