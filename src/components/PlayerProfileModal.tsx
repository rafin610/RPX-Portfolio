import { useEffect } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, Shield, X } from 'lucide-react';
import { BRAND } from '../data/brand';
import { PLAYERS, type Player } from '../data/team';
import { PlayerAuraBackdrop } from './PlayerAuraBackdrop';
import { CrestMark } from './ui/CrestMark';
import { OniSeal } from './ui/OniSeal';

interface PlayerProfileModalProps {
  player: Player | null;
  onClose: () => void;
  onSelectPlayer: (player: Player) => void;
}

/**
 * Full-screen individual player dossier.
 * Preserves URL hash sync (#player/:id), hash navigation and Esc / arrow keys.
 */
export function PlayerProfileModal({
  player,
  onClose,
  onSelectPlayer,
}: PlayerProfileModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!player) return;

    const currentIndex = PLAYERS.findIndex((item) => item.id === player.id);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const next = PLAYERS[(currentIndex + 1) % PLAYERS.length];
        onSelectPlayer(next);
      } else if (event.key === 'ArrowLeft') {
        const prev =
          PLAYERS[(currentIndex - 1 + PLAYERS.length) % PLAYERS.length];
        onSelectPlayer(prev);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [player, onClose, onSelectPlayer]);

  if (!player) return null;

  const currentIndex = PLAYERS.findIndex((item) => item.id === player.id);
  const prevPlayer =
    PLAYERS[(currentIndex - 1 + PLAYERS.length) % PLAYERS.length];
  const nextPlayer = PLAYERS[(currentIndex + 1) % PLAYERS.length];

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${player.ign} Individual Profile`}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[60] flex flex-col overflow-x-hidden overflow-y-auto bg-ink/95 text-bone backdrop-blur-xl"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(143,16,24,0.22),transparent_48%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 overflow-hidden"
        >
          <CrestMark
            className="absolute -right-40 top-24 h-[700px] w-[700px] opacity-[0.045]"
            imgClassName="mix-blend-screen"
          />
        </div>

        {/* Dossier top bar */}
        <div className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-bone/10 bg-ink/90 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <CrestMark plate className="chamfer-sm h-9 w-9" />
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.26em] text-bone/60 sm:inline">
              PLAYER DOSSIER // {player.index} OF{' '}
              {String(PLAYERS.length).padStart(2, '0')}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectPlayer(prevPlayer)}
              aria-label={`Previous player: ${prevPlayer.ign}`}
              className="chamfer-sm inline-flex h-9 items-center gap-1.5 border border-bone/15 bg-coal px-3 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/75 transition-colors hover:border-ember hover:bg-crimson hover:text-bone"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Prev</span>
            </button>
            <button
              type="button"
              onClick={() => onSelectPlayer(nextPlayer)}
              aria-label={`Next player: ${nextPlayer.ign}`}
              className="chamfer-sm inline-flex h-9 items-center gap-1.5 border border-bone/15 bg-coal px-3 font-mono text-[9px] uppercase tracking-[0.16em] text-bone/75 transition-colors hover:border-ember hover:bg-crimson hover:text-bone"
            >
              <span className="hidden sm:inline">Next</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close player profile"
              className="chamfer-sm ml-1 inline-flex h-9 w-9 items-center justify-center bg-crimson text-bone transition-colors hover:bg-ember"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main dossier stage */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1520px] flex-1 items-center px-4 py-7 sm:px-8 lg:px-10 lg:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={player.id}
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }
              }
              animate={{ opacity: 1, y: 0 }}
              exit={
                prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
            >
              {/* Chamfered Crimson Portrait Stage */}
              <div className="chamfer-card dark-red-panel relative flex h-[410px] items-end justify-center overflow-hidden shadow-[0_30px_70px_-20px_rgba(143,16,24,0.5)] sm:h-[510px] lg:col-span-6 lg:h-[600px]">
                <div
                  aria-hidden="true"
                  className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-25"
                />
                <div
                  aria-hidden="true"
                  className="bg-halftone pointer-events-none absolute inset-0 opacity-[0.06]"
                />
                <CrestMark
                  className="pointer-events-none absolute left-1/2 top-1/2 h-[88%] w-[88%] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
                  imgClassName="mix-blend-screen"
                />
                <PlayerAuraBackdrop variant={player.aura} intense />

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute left-5 top-4 select-none font-display text-7xl leading-none text-bone/[0.16] sm:text-8xl"
                >
                  {player.index}
                </span>

                <OniSeal
                  glyph="鬼"
                  className="chamfer-sm absolute right-5 top-5 z-20 h-11 w-11 text-base sm:right-7 sm:top-7 sm:h-12 sm:w-12 sm:text-lg"
                />

                <span
                  aria-hidden="true"
                  className="vertical-jp pointer-events-none absolute left-4 top-1/2 hidden -translate-y-1/2 select-none font-jp text-4xl font-bold tracking-[0.2em] text-bone/20 lg:block"
                >
                  修羅
                </span>

                <img
                  src={player.image}
                  alt={`${player.ign} — ${player.role}`}
                  className={`relative z-20 h-full w-auto max-w-full select-none object-contain object-bottom px-4 pt-12 drop-shadow-[0_28px_36px_rgba(0,0,0,0.65)] ${player.profileImageClass}`}
                />

                <div className="pointer-events-none absolute inset-x-5 bottom-4 z-20 flex items-center justify-between gap-3">
                  <span className="font-mono text-[8px] uppercase tracking-[0.26em] text-bone/60">
                    OFFICIAL ROSTER PORTRAIT
                  </span>
                  <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-bone/80">
                    {player.index} / 05
                  </span>
                </div>
              </div>

              {/* Dossier information */}
              <div className="lg:col-span-6">
                <div className="chamfer-sm inline-flex items-center gap-2 bg-crimson/30 px-3.5 py-1.5 ring-1 ring-ember/45">
                  <span className="h-1.5 w-1.5 bg-ember" />
                  <span className="font-mono text-[9px] font-medium uppercase tracking-[0.24em] text-bone/90">
                    {player.code}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-[clamp(3.2rem,7vw,5.6rem)] uppercase leading-[0.82] tracking-[-0.015em] text-bone">
                  {player.ign}
                </h2>

                <p className="mt-3 font-condensed text-lg font-semibold uppercase tracking-[0.18em] text-bone/70 sm:text-xl">
                  {player.role}
                </p>

                <div className="my-6 flex items-center gap-3">
                  <span aria-hidden="true" className="h-[2px] w-16 bg-ember" />
                  <span aria-hidden="true" className="h-px flex-1 bg-bone/15" />
                  <span className="font-jp text-sm text-bone/35">紅</span>
                </div>

                <p className="text-base leading-relaxed text-bone/75 sm:text-lg">
                  {player.summary}
                </p>

                <div className="mt-7">
                  <p className="font-mono text-[9px] uppercase tracking-[0.28em] text-bone/45">
                    ROLE RESPONSIBILITIES
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {player.focusAreas.map((focus) => (
                      <span
                        key={focus}
                        className="chamfer-sm border border-bone/15 bg-coal px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-bone/85"
                      >
                        {focus}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 grid gap-4 border-t border-bone/10 pt-6 sm:grid-cols-2">
                  <div className="chamfer-sm flex items-center gap-3.5 border border-bone/10 bg-coal/80 p-4">
                    <Shield className="h-5 w-5 shrink-0 text-ember" aria-hidden="true" />
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.24em] text-bone/45">
                        ORGANIZATION
                      </span>
                      <span className="mt-1 block font-condensed text-base font-semibold uppercase tracking-[0.08em] text-bone">
                        {player.organization}
                      </span>
                    </div>
                  </div>

                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chamfer-btn group flex items-center justify-between bg-crimson p-4 transition-all duration-300 hover:bg-ember"
                  >
                    <div>
                      <span className="block font-mono text-[8px] uppercase tracking-[0.24em] text-bone/70">
                        OFFICIAL SOCIAL
                      </span>
                      <span className="mt-1 block font-condensed text-base font-bold uppercase tracking-[0.08em] text-bone">
                        RED PARADOX FB
                      </span>
                    </div>
                    <ArrowUpRight
                      className="h-5 w-5 text-bone transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Quick profile switcher */}
        <div className="relative z-10 border-t border-bone/10 bg-coal/75 px-4 py-4 sm:px-8">
          <div className="mx-auto flex max-w-[1520px] flex-wrap items-center justify-center gap-3 sm:justify-between">
            <span className="hidden font-mono text-[9px] uppercase tracking-[0.28em] text-bone/40 md:inline">
              SWITCH ROSTER PROFILE
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2">
              {PLAYERS.map((item) => {
                const isActive = item.id === player.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectPlayer(item)}
                    className={`chamfer-sm px-3.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] transition-all duration-300 ${
                      isActive
                        ? 'bg-crimson text-bone'
                        : 'border border-bone/10 bg-ink/60 text-bone/55 hover:border-bone/30 hover:text-bone'
                    }`}
                  >
                    {item.ign}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
