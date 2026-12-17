interface OniSealProps {
  glyph?: string;
  className?: string;
  tone?: 'solid' | 'outline';
}

/**
 * Decorative hanko-style seal used as a small Oni motif throughout the site.
 */
export function OniSeal({
  glyph = '鬼',
  className = '',
  tone = 'solid',
}: OniSealProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex select-none items-center justify-center border font-jp leading-none ${
        tone === 'solid'
          ? 'border-bone/25 bg-crimson text-bone'
          : 'border-current text-current'
      } ${className}`}
    >
      {glyph}
    </span>
  );
}
