import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  topic?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

export function SectionHeading({
  topic,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
}: SectionHeadingProps) {
  const isDark = tone === 'dark';

  return (
    <div
      className={cn(
        'max-w-[65ch]',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      {topic && (
        <p className={cn('mb-2.5 text-sm font-medium', isDark ? 'text-[#8EC2AF]' : 'text-[#174E3E]')}>
          {topic}
        </p>
      )}
      <h2
        className={cn(
          'font-display text-3xl font-semibold leading-[1.16] tracking-tight sm:text-4xl',
          isDark ? 'text-[#FBFBF9]' : 'text-[#131B23]'
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cn('mt-3.5 text-base leading-[1.65]', isDark ? 'text-[#CBD5DF]' : 'text-[#52606D]')}>
          {description}
        </p>
      )}
    </div>
  );
}
