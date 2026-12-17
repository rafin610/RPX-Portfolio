import { motion, useReducedMotion } from 'framer-motion';
import type { PlayerAuraVariant } from '../data/team';

interface PlayerAuraBackdropProps {
  variant: PlayerAuraVariant;
  isHovered?: boolean;
  intense?: boolean;
  lightCard?: boolean;
}

/**
 * Per-player studio lighting layer for roster cards and the dossier view.
 * Supports both deep crimson-ink stages and the elevated bone centerpiece card.
 */
export function PlayerAuraBackdrop({
  variant,
  isHovered = false,
  intense = false,
  lightCard = false,
}: PlayerAuraBackdropProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeBoost = isHovered || intense;

  if (lightCard) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: activeBoost ? [1.04, 1.12, 1.04] : [1, 1.05, 1],
                  opacity: activeBoost ? 0.95 : 0.72,
                }
          }
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-[38%] h-[78%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,27,36,0.34)_0%,rgba(143,16,24,0.14)_48%,transparent_74%)] blur-2xl"
        />
        <div
          className={`absolute -right-10 top-6 h-[130%] w-20 rotate-[24deg] bg-gradient-to-b from-crimson/35 via-crimson/10 to-transparent blur-md transition-opacity duration-500 ${
            activeBoost ? 'opacity-90' : 'opacity-50'
          }`}
        />
        <div
          className={`absolute -left-8 bottom-8 h-[110%] w-14 rotate-[24deg] bg-gradient-to-t from-crimson/30 via-transparent to-transparent blur-sm transition-opacity duration-500 ${
            activeBoost ? 'opacity-85' : 'opacity-45'
          }`}
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-bone via-bone/40 to-transparent" />
      </div>
    );
  }

  switch (variant) {
    case 'crimson-surge':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: activeBoost ? [1.04, 1.12, 1.04] : [1, 1.05, 1],
                    opacity: activeBoost ? 0.9 : 0.6,
                  }
            }
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-1/2 top-[42%] h-[80%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,27,36,0.48)_0%,rgba(91,8,13,0.22)_46%,transparent_72%)] blur-2xl"
          />
          <div
            className={`absolute -right-8 top-8 h-[140%] w-24 rotate-[22deg] bg-gradient-to-b from-bone/15 via-ember/15 to-transparent blur-md transition-opacity duration-500 ${
              activeBoost ? 'opacity-80' : 'opacity-35'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
        </div>
      );

    case 'tactical-column':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={`absolute inset-y-0 left-1/2 w-[56%] -translate-x-1/2 bg-gradient-to-b from-ember/35 via-crimson/20 to-transparent blur-xl transition-all duration-500 ${
              activeBoost ? 'scale-x-110 opacity-95' : 'opacity-65'
            }`}
          />
          <div
            className={`absolute inset-x-6 top-[36%] h-px bg-gradient-to-r from-transparent via-bone/35 to-transparent transition-opacity duration-300 ${
              activeBoost ? 'opacity-100' : 'opacity-40'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 via-ink/55 to-transparent" />
        </div>
      );

    case 'ember-slash':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={`absolute -left-16 top-[26%] h-40 w-[150%] -rotate-[24deg] bg-gradient-to-r from-transparent via-ember/38 to-transparent blur-xl transition-all duration-500 ${
              activeBoost ? '-translate-y-1.5 opacity-95' : 'opacity-55'
            }`}
          />
          <div
            className={`absolute -left-10 top-[38%] h-[2px] w-[140%] -rotate-[24deg] bg-gradient-to-r from-transparent via-bone/50 to-transparent transition-opacity duration-300 ${
              activeBoost ? 'opacity-95' : 'opacity-45'
            }`}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
        </div>
      );

    case 'executive-halo':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={`absolute left-1/2 top-[34%] h-56 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full border border-bone/25 transition-transform duration-500 ${
              activeBoost ? 'scale-105 border-ember/70' : 'scale-100'
            }`}
          />
          <div className="absolute left-1/2 top-[38%] h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(194,27,36,0.42)_0%,rgba(143,16,24,0.14)_55%,transparent_75%)] blur-2xl" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
        </div>
      );

    case 'chiaroscuro-rim':
      return (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div
            className={`absolute left-[-12%] top-[18%] h-64 w-48 rounded-full bg-ember/35 blur-[70px] transition-opacity duration-500 ${
              activeBoost ? 'opacity-95' : 'opacity-60'
            }`}
          />
          <div className="absolute inset-y-6 right-0 w-[2px] bg-gradient-to-b from-transparent via-ember/60 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/90 via-ink/50 to-transparent" />
        </div>
      );
  }
}
