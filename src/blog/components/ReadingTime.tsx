import { Clock3 } from 'lucide-react';

import { getBlogUiCopy } from '@/blog/utils/copy';
import type { BlogArticle } from '@/blog/types';
import { cn } from '@/lib/utils';

type ReadingTimeProps = {
  minutes: number;
  language?: BlogArticle['language'];
  className?: string;
};

const ReadingTime = ({ minutes, language = 'pt-PT', className }: ReadingTimeProps) => {
  const copy = getBlogUiCopy(language);

  return (
    <span className={cn('flex items-center gap-2 text-sm text-muted-foreground', className)}>
      <Clock3 className="size-4 text-primary" />
      {minutes} {copy.minutesRead}
    </span>
  );
};

export default ReadingTime;
