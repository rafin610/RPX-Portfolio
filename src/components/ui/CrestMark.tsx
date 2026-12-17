import { BRAND } from '../../data/brand';

interface CrestMarkProps {
  className?: string;
  imgClassName?: string;
  plate?: boolean;
  alt?: string;
}

/**
 * Official RED PARADOX crest. Uses a crest-only crop so it can sit cleanly
 * in navigation, seals and oversized watermark compositions.
 */
export function CrestMark({
  className = '',
  imgClassName = '',
  plate = false,
  alt = '',
}: CrestMarkProps) {
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center ${
        plate ? 'border border-bone/20 bg-crimson/25 p-1.5' : ''
      } ${className}`}
    >
      <img
        src={BRAND.crest}
        alt={alt}
        aria-hidden={alt ? undefined : true}
        className={`h-full w-full object-contain ${imgClassName}`}
      />
    </span>
  );
}
