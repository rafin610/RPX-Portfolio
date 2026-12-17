interface MarqueeProps {
  items: readonly string[];
  tone?: 'crimson' | 'ink' | 'bone';
  speed?: 'slow' | 'normal' | 'fast';
  className?: string;
}

const TONE_CLASSES: Record<NonNullable<MarqueeProps['tone']>, string> = {
  crimson: 'border-blood/50 bg-crimson text-bone',
  ink: 'border-bone/10 bg-ink text-bone',
  bone: 'border-ink/15 bg-bone text-ink',
};

const SPEED_CLASSES: Record<NonNullable<MarqueeProps['speed']>, string> = {
  slow: 'marquee-track-slow',
  normal: '',
  fast: 'marquee-track-fast',
};

/**
 * Decorative looping editorial ticker. Content is duplicated for a seamless
 * loop and hidden from assistive tech; the same copy lives in the page itself.
 */
export function Marquee({
  items,
  tone = 'crimson',
  speed = 'normal',
  className = '',
}: MarqueeProps) {
  const group = (
    <div className="flex shrink-0 items-center">
      {items.map((item, index) => (
        <span
          key={`${item}-${index}`}
          className="flex shrink-0 items-center whitespace-nowrap font-condensed text-sm font-semibold uppercase tracking-[0.26em]"
        >
          {item}
          <span
            aria-hidden="true"
            className="mx-5 inline-block h-1.5 w-1.5 rotate-45 bg-current opacity-60 sm:mx-7"
          />
        </span>
      ))}
    </div>
  );

  return (
    <div
      aria-hidden="true"
      className={`relative overflow-hidden border-y py-2.5 ${TONE_CLASSES[tone]} ${className}`}
    >
      <div className={`marquee-track ${SPEED_CLASSES[speed]}`}>
        {group}
        {group}
      </div>
    </div>
  );
}
