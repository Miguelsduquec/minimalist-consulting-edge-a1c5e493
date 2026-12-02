import React from 'react';
import { useCopy } from '@/i18n';

const copy = {
  en: { partner: 'Microsoft Partner', available: 'Available for Projects' },
  pt: { partner: 'Parceiro Microsoft', available: 'Disponível para projetos' },
};

const PartnerAvailabilityBadge = () => {
  const t = useCopy(copy);
  return (
    <div className="surface-panel mb-5 inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 rounded-full px-3 py-2 sm:mb-8 sm:gap-2 sm:px-4 sm:py-2.5">
      <div className="flex items-center gap-1">
        <svg width="16" height="16" className="sm:h-5 sm:w-5" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="11" height="11" fill="#F25022" />
          <rect x="12" width="11" height="11" fill="#7FBA00" />
          <rect y="12" width="11" height="11" fill="#00A4EF" />
          <rect x="12" y="12" width="11" height="11" fill="#FFB900" />
        </svg>
      </div>
      <span className="text-xs font-medium text-muted-foreground min-[390px]:text-[13px] sm:text-sm">
        {t.partner}
      </span>
      <div className="size-1.5 animate-pulse rounded-full bg-accent" />
      <span className="text-xs font-medium text-muted-foreground min-[390px]:text-[13px] sm:text-sm">
        {t.available}
      </span>
    </div>
  );
};

export default PartnerAvailabilityBadge;
