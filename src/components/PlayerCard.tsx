import { useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Player } from '../data/team';
import { PlayerAuraBackdrop } from './PlayerAuraBackdrop';
import { CrestMark } from './ui/CrestMark';

const PLAYER_KANJI: Record<string, string> = {
  farhan: '鬼',
  riven: '謀',
  safuxo: '閃',
  rafin: '王',
  speedy: '影',
};

interface PlayerCardProps {
  player: Player;
  onSelect: (player: Player) => void;
  variant: 'collection' | 'leadership';
  isCenterpiece?: boolean;
  delayIndex?: number;
}

/**
 * Chamfered 3D depth roster card matching the reference "Our Collection" design.
 * - collection: 5-card / 3-card vertical showcase card; center anchor gets elevated bone styling.
 * - leadership: expanded horizontal executive split card when filtered to Management.
 */
export function PlayerCard({
  player,
  onSelect,
  variant,
  isCenterpiece = false,
  delayIndex = 0,
}: PlayerCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 200,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 200,
    damping: 22,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - 0.5);
    pointerY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  const resetPointer = () => {
    setIsHovered(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const shortName = player.ign.replace('RPX ', '');
  const kanji = PLAYER_KANJI[player.id] ?? '鬼';

  if (variant === 'leadership') {
    const isFounder = player.id === 'rafin';

    return (
      <motion.button
        type="button"
        data-interactive="true"
        onClick={() => onSelect(player)}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{
          duration: 0.55,
          delay: delayIndex * 0.08,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="chamfer-card group relative flex w-full flex-col overflow-hidden bg-ink text-left text-bone shadow-[0_24px_50px_-18px_rgba(10,10,10,0.45)] transition-transform duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember sm:flex-row"
      >
        <div
          className={`dark-red-panel relative flex h-[320px] w-full shrink-0 items-end justify-center overflow-hidden sm:h-[380px] sm:w-[44%] ${
            isFounder ? 'sm:order-1' : 'sm:order-2'
          }`}
        >
          <PlayerAuraBackdrop variant={player.aura} isHovered={isHovered} />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-3 select-none font-jp text-6xl font-black leading-none text-bone/15"
          >
            {kanji}
          </span>
          <CrestMark
            className="pointer-events-none absolute left-1/2 top-1/2 h-[82%] w-[82%] -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
            imgClassName="mix-blend-screen"
          />

          <motion.img
            src={player.image}
            alt={`${player.ign} — ${player.role}`}
            loading="lazy"
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: isHovered ? 1.05 : 1, y: isHovered ? -5 : 0 }
            }
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 h-full w-auto max-w-full select-none object-contain object-bottom px-4 pt-6 ${
              player.id === 'speedy' ? 'max-h-[320px] sm:max-h-[350px]' : ''
            }`}
          />
        </div>

        <div
          className={`relative z-20 flex flex-1 flex-col justify-between p-6 sm:p-8 ${
            isFounder ? 'sm:order-2' : 'sm:order-1'
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.26em] text-ember">
                {player.code}
              </span>
              <span className="font-mono text-[10px] text-bone/40">
                {player.index}
              </span>
            </div>

            <h3 className="mt-3 font-display text-4xl uppercase leading-none tracking-[-0.01em] text-bone sm:text-[2.7rem]">
              {player.ign}
            </h3>
            <p className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-bone/60">
              {player.role}
            </p>

            <div className="mt-4 h-px w-12 bg-crimson transition-all duration-300 group-hover:w-24 group-hover:bg-ember" />

            <p className="mt-4 text-[13px] leading-relaxed text-bone/70">
              {player.summary}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {player.focusAreas.map((focus) => (
                <span
                  key={focus}
                  className="chamfer-sm border border-bone/15 bg-coal px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-bone/70"
                >
                  {focus}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <span className="chamfer-btn flex w-full items-center justify-between bg-bone px-4 py-2.5 font-condensed text-sm font-bold uppercase tracking-[0.16em] text-ink transition-colors duration-300 group-hover:bg-crimson group-hover:text-bone">
              <span>OPEN DOSSIER</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </div>
        </div>
      </motion.button>
    );
  }

  // Reference Collection Card (4 flanking crimson/dark cards + 1 elevated bone centerpiece card)
  const cardGradient = isCenterpiece
    ? 'bg-bone text-ink shadow-[0_36px_70px_-18px_rgba(10,10,10,0.42)] ring-2 ring-ink/10'
    : player.id === 'riven' || player.id === 'speedy'
    ? 'bg-[linear-gradient(168deg,#8F1018_0%,#5B080D_52%,#140607_100%)] text-bone shadow-[0_24px_45px_-16px_rgba(10,10,10,0.45)]'
    : 'bg-[linear-gradient(165deg,#9C121C_0%,#6E0A11_50%,#210608_100%)] text-bone shadow-[0_24px_45px_-16px_rgba(10,10,10,0.45)]';

  return (
    <motion.button
      type="button"
      data-interactive="true"
      onClick={() => onSelect(player)}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => setIsHovered(true)}
      onPointerLeave={resetPointer}
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.55,
        delay: delayIndex * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
      }
      className={`chamfer-card preserve-3d group relative flex w-full flex-col justify-between overflow-hidden text-left transition-shadow duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${cardGradient} ${
        isCenterpiece
          ? 'min-h-[430px] sm:min-h-[460px] lg:min-h-[485px]'
          : 'min-h-[390px] sm:min-h-[420px] lg:min-h-[430px]'
      }`}
    >
      {/* Top Header inside card: Short IGN left + Index/Role badge right */}
      <div
        className="relative z-30 flex items-start justify-between gap-2 px-4 pt-4 sm:px-5 sm:pt-5"
        style={{ transform: 'translateZ(26px)' }}
      >
        <div className="min-w-0">
          <h3
            className={`font-display text-[1.75rem] uppercase leading-[0.88] tracking-[-0.01em] sm:text-[2rem] ${
              isCenterpiece ? 'text-ink' : 'text-bone'
            }`}
          >
            {shortName}
          </h3>
          <span
            className={`mt-1 block font-mono text-[8px] font-semibold uppercase tracking-[0.2em] ${
              isCenterpiece ? 'text-crimson' : 'text-bone/70'
            }`}
          >
            {player.role}
          </span>
        </div>

        <div className="shrink-0 text-right">
          <span
            className={`block font-condensed text-sm font-bold leading-none ${
              isCenterpiece ? 'text-ink' : 'text-bone'
            }`}
          >
            {player.index}
          </span>
          <span
            className={`mt-0.5 block font-mono text-[7px] uppercase tracking-[0.18em] ${
              isCenterpiece ? 'text-ink/55' : 'text-bone/55'
            }`}
          >
            {player.category === 'active' ? 'SQUAD' : 'MGMT'}
          </span>
        </div>
      </div>

      {/* Center 3D Layered Portrait Stage */}
      <div className="relative flex flex-1 items-end justify-center overflow-hidden pt-2">
        <PlayerAuraBackdrop
          variant={player.aura}
          isHovered={isHovered}
          lightCard={isCenterpiece}
        />

        {/* Back Z-layer: Giant Kanji + Crest Watermark */}
        <span
          aria-hidden="true"
          style={{ transform: 'translateZ(-12px)' }}
          className={`pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none text-center font-jp text-[8.5rem] font-black leading-none transition-transform duration-500 group-hover:scale-105 ${
            isCenterpiece ? 'text-crimson/20' : 'text-bone/15'
          }`}
        >
          {kanji}
        </span>

        <CrestMark
          className={`pointer-events-none absolute left-1/2 top-[44%] h-[78%] w-[78%] -translate-x-1/2 -translate-y-1/2 ${
            isCenterpiece ? 'opacity-[0.08]' : 'opacity-[0.1]'
          }`}
          imgClassName={isCenterpiece ? '' : 'mix-blend-screen'}
        />

        {/* Mid Z-layer: Player Cutout Portrait */}
        <motion.img
          src={player.image}
          alt={`${player.ign} — ${player.role}`}
          loading="lazy"
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  scale: isHovered ? 1.06 : 1,
                  y: isHovered ? -6 : 0,
                }
          }
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ transform: 'translateZ(20px)' }}
          className={`relative z-20 w-auto max-w-[90%] select-none object-contain object-bottom px-2 drop-shadow-[0_22px_28px_rgba(0,0,0,0.48)] ${
            isCenterpiece
              ? 'h-[295px] sm:h-[320px] lg:h-[340px]'
              : 'h-[255px] sm:h-[280px] lg:h-[290px]'
          }`}
        />
      </div>

      {/* Bottom Chamfered Action Button matching reference "Buy Now" bars */}
      <div
        className="relative z-30 p-3.5 pt-2 sm:p-4 sm:pt-2"
        style={{ transform: 'translateZ(34px)' }}
      >
        <div
          className={`chamfer-btn flex w-full items-center justify-between px-4 py-2.5 font-condensed text-xs font-bold uppercase tracking-[0.18em] transition-all duration-300 sm:text-[13px] ${
            isCenterpiece
              ? 'bg-crimson text-bone shadow-[0_12px_24px_-8px_rgba(143,16,24,0.65)] group-hover:bg-blood'
              : 'bg-bone text-ink shadow-[0_10px_22px_-8px_rgba(10,10,10,0.5)] group-hover:bg-ink group-hover:text-bone'
          }`}
        >
          <span>OPEN DOSSIER</span>
          <ArrowUpRight
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.button>
  );
}
