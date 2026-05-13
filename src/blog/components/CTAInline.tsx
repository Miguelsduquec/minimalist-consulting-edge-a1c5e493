import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { trackEvent } from '@/utils/analytics';
import { isLegacyContactHref, normalizeContactHref } from '@/utils/contact';

type CTAInlineProps = {
  title: string;
  description: string;
  buttonLabel: string;
  buttonHref: string;
  variant?: 'discovery-call' | 'services' | 'audit';
  className?: string;
  analyticsContext?: string;
};

const CTAInline = ({
  title,
  description,
  buttonLabel,
  buttonHref,
  variant = 'discovery-call',
  className,
  analyticsContext = 'blog_cta',
}: CTAInlineProps) => {
  const resolvedHref = normalizeContactHref(buttonHref);
  const resolvedLabel =
    isLegacyContactHref(buttonHref) && /book|call|discovery/i.test(buttonLabel)
      ? 'Contact Polped'
      : buttonLabel;

  return (
    <div
      className={cn(
        'surface-panel-strong overflow-hidden rounded-[2rem] p-5 sm:p-8',
        variant === 'services' ? 'bg-gradient-subtle' : 'bg-gradient-hero',
        className,
      )}
    >
      <div className="flex flex-col gap-5 sm:gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-primary">
            Next step
          </p>
          <h2 className="mt-3 break-words text-xl font-semibold tracking-tight text-foreground sm:text-3xl">
            {title}
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>
        </div>

        <Button
          asChild
          className="h-auto w-full justify-between whitespace-normal px-4 py-3 text-left leading-6 sm:w-auto"
        >
          <Link
            to={resolvedHref}
            onClick={() =>
              trackEvent('cta_click', {
                context: analyticsContext,
                label: resolvedLabel,
                href: resolvedHref,
                variant,
              })
            }
          >
            {resolvedLabel}
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </div>
  );
};

export default CTAInline;
