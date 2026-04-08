import { Link } from 'react-router-dom';

import { cn } from '@/lib/utils';

type CategoryPillProps = {
  label: string;
  active?: boolean;
  href?: string;
  onClick?: () => void;
  className?: string;
};

const baseClassName =
  'inline-flex max-w-full items-center justify-center rounded-full border px-3 py-1.5 text-[11px] font-semibold uppercase leading-5 tracking-[0.12em] text-center whitespace-normal transition-colors duration-200 sm:text-xs sm:tracking-[0.16em]';

const CategoryPill = ({
  label,
  active = false,
  href,
  onClick,
  className,
}: CategoryPillProps) => {
  const pillClassName = cn(
    baseClassName,
    active
      ? 'border-primary/30 bg-primary/10 text-primary'
      : 'border-border/80 bg-background/80 text-muted-foreground hover:border-primary/20 hover:text-foreground',
    className,
  );

  if (href) {
    return (
      <Link to={href} className={pillClassName}>
        {label}
      </Link>
    );
  }

  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={pillClassName}>
        {label}
      </button>
    );
  }

  return <span className={pillClassName}>{label}</span>;
};

export default CategoryPill;
