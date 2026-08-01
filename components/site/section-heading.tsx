import { cn } from '@/lib/utils';
import Reveal from './reveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  light?: boolean;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        'max-w-2xl',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            'mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em]',
            align === 'center' ? 'justify-center' : 'justify-start',
            light ? 'text-gold-300' : 'text-gold-600'
          )}
        >
          <span className="h-px w-8 bg-current opacity-50" />
          {eyebrow}
          <span className="h-px w-8 bg-current opacity-50" />
        </div>
      )}
      <h2
        className={cn(
          'font-serif text-3xl font-bold leading-[1.15] sm:text-4xl md:text-[2.6rem]',
          light ? 'text-cream-50' : 'text-coffee-900'
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-5 text-base leading-relaxed sm:text-lg',
            light ? 'text-cream-200/80' : 'text-coffee-700/80'
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
