import type { ReactNode } from 'react';

interface SectionTagProps {
  index: string;
  children: ReactNode;
  surface?: 'dark' | 'light';
  className?: string;
}

/**
 * Numbered editorial section marker with chamfered index plate.
 * `surface` describes the section background, not the text colour.
 */
export function SectionTag({
  index,
  children,
  surface = 'dark',
  className = '',
}: SectionTagProps) {
  const isLightSurface = surface === 'light';

  return (
    <div
      className={`flex items-center gap-3 font-mono text-[10px] font-medium uppercase tracking-[0.28em] sm:text-[11px] ${
        isLightSurface ? 'text-ink/65' : 'text-bone/70'
      } ${className}`}
    >
      <span
        className={`chamfer-sm inline-flex h-7 min-w-8 items-center justify-center px-2 text-[10px] font-semibold tracking-[0.14em] ${
          isLightSurface
            ? 'bg-crimson text-bone'
            : 'bg-bone text-crimson'
        }`}
      >
        {index}
      </span>
      <span
        aria-hidden="true"
        className={`h-px w-8 ${isLightSurface ? 'bg-ink/25' : 'bg-bone/30'}`}
      />
      <span>{children}</span>
    </div>
  );
}
