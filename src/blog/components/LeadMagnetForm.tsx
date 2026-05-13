import { useState, type ChangeEvent, type FormEvent } from 'react';

import type { BlogArticle, BlogLeadMagnetFormData } from '@/blog/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import { trackEvent } from '@/utils/analytics';

type LeadMagnetFormProps = {
  article: BlogArticle;
  title: string;
  description: string;
  assetName: string;
  submitLabel: string;
};

const buildMailtoHref = (article: BlogArticle, assetName: string, formData: BlogLeadMagnetFormData) => {
  const subject = encodeURIComponent(`Lead magnet request: ${assetName}`);
  const body = encodeURIComponent(
    [
      `Article: ${article.title}`,
      `Slug: ${article.slug}`,
      `Requested asset: ${assetName}`,
      '',
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      `Company: ${formData.company || 'Not provided'}`,
    ].join('\n'),
  );

  return `mailto:info@polped.com?subject=${subject}&body=${body}`;
};

const LeadMagnetForm = ({
  article,
  title,
  description,
  assetName,
  submitLabel,
}: LeadMagnetFormProps) => {
  const [formData, setFormData] = useState<BlogLeadMagnetFormData>({
    name: '',
    email: '',
    company: '',
  });

  const handleChange =
    (field: keyof BlogLeadMagnetFormData) => (event: ChangeEvent<HTMLInputElement>) => {
      setFormData((current) => ({ ...current, [field]: event.target.value }));
    };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    trackEvent('lead_magnet_submit', {
      article_slug: article.slug,
      lead_magnet: assetName,
      article_language: article.language,
      topic_cluster: article.topicCluster,
    });

    toast({
      title: article.language === 'en' ? 'Request ready to send' : 'Pedido pronto a enviar',
      description:
        article.language === 'en'
          ? 'Your email app should open with the lead magnet request prefilled.'
          : 'A sua app de email deve abrir com o pedido do lead magnet preenchido.',
    });

    window.location.href = buildMailtoHref(article, assetName, formData);
  };

  return (
    <section className="rounded-[1.75rem] border border-primary/20 bg-primary/5 px-4 py-5 sm:px-6 sm:py-6">
      <div className="space-y-4">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
            Lead magnet
          </p>
          <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            {title}
          </h3>
          <p className="text-sm leading-7 text-muted-foreground sm:text-base">{description}</p>
        </div>

        <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor={`${article.slug}-lead-name`}>Name</Label>
            <Input
              id={`${article.slug}-lead-name`}
              value={formData.name}
              onChange={handleChange('name')}
              placeholder="Your name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor={`${article.slug}-lead-email`}>Email</Label>
            <Input
              id={`${article.slug}-lead-email`}
              type="email"
              value={formData.email}
              onChange={handleChange('email')}
              placeholder="you@company.com"
              required
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <Label htmlFor={`${article.slug}-lead-company`}>Company</Label>
            <Input
              id={`${article.slug}-lead-company`}
              value={formData.company}
              onChange={handleChange('company')}
              placeholder="Company name"
            />
          </div>

          <div className="md:col-span-2">
            <Button type="submit" className="w-full justify-between sm:w-auto">
              {submitLabel}
            </Button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default LeadMagnetForm;
