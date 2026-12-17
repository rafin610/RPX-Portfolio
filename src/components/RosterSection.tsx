import { useRef, useState } from 'react';
import { PLAYERS, type Player } from '../data/team';
import { useGsapScrollChoreography } from '../hooks/useGsapScrollChoreography';
import { PlayerCard } from './PlayerCard';
import { CrestMark } from './ui/CrestMark';
import { Reveal } from './ui/Reveal';
import { SectionTag } from './ui/SectionTag';

interface RosterSectionProps {
  onSelectPlayer: (player: Player) => void;
}

type RosterFilter = 'all' | 'active' | 'management';

const FILTER_TABS: { id: RosterFilter; label: string; count: string }[] = [
  { id: 'all', label: 'All Members', count: '05' },
  { id: 'active', label: 'Active Squad', count: '03' },
  { id: 'management', label: 'Founders & Mgmt', count: '02' },
];

/**
 * Off-white "Our Collection" roster showcase matching the reference 5-card fan.
 * - Default ("all") desktop order places Farhan in the elevated center bone card,
 *   flanked by Riven, SAFuxo, Rafin, and Speedy in deep crimson chamfered cards.
 * - Mobile preserves Farhan first (Primary -> IGL -> Secondary -> Founders).
 */
export function RosterSection({ onSelectPlayer }: RosterSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [filter, setFilter] = useState<RosterFilter>('all');

  useGsapScrollChoreography(sectionRef);

  const farhan = PLAYERS.find((player) => player.id === 'farhan')!;
  const riven = PLAYERS.find((player) => player.id === 'riven')!;
  const safuxo = PLAYERS.find((player) => player.id === 'safuxo')!;
  const rafin = PLAYERS.find((player) => player.id === 'rafin')!;
  const speedy = PLAYERS.find((player) => player.id === 'speedy')!;

  // Desktop 5-card fan order: Riven, SAFuxo, [FARHAN center], Rafin, Speedy
  const desktopAllOrder = [riven, safuxo, farhan, rafin, speedy];
  const desktopActiveOrder = [riven, farhan, safuxo];
  const leadershipLineup = [rafin, speedy];

  return (
    <section
      id="roster"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-bone text-ink"
    >
      <div
        aria-hidden="true"
        className="bg-editorial-grid-ink pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />
      <CrestMark className="pointer-events-none absolute -right-28 top-12 h-[500px] w-[500px] opacity-[0.045]" />
      <span
        aria-hidden="true"
        className="vertical-jp pointer-events-none absolute right-5 top-40 hidden font-jp text-6xl font-black tracking-[0.2em] text-ink/[0.06] xl:block"
      >
        修羅五人
      </span>

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        {/* Reference-aligned Header: Crest mark + Oversized "OUR COLLECTION" */}
        <Reveal>
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex items-start gap-4">
              <span className="chamfer-sm mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center bg-crimson/10 p-1.5 ring-1 ring-crimson/30">
                <CrestMark className="h-full w-full" alt="" />
              </span>
              <div>
                <SectionTag index="02" surface="light">
                  OFFICIAL ROSTER // THE FIVE OF PARADOX
                </SectionTag>
                <p className="mt-3 max-w-md text-[13.5px] leading-relaxed text-ink/65 sm:text-sm">
                  Select any member to inspect their full individual profile,
                  tactical role, and organization identity.
                </p>
              </div>
            </div>

            <h2 className="headline-echo font-display uppercase leading-[0.82] tracking-[-0.025em] text-ink lg:text-right">
              <span className="block text-[clamp(3.6rem,9.2vw,7.8rem)]">
                OUR <span className="text-crimson">COLLECTION</span>
              </span>
            </h2>
          </div>
        </Reveal>

        {/* Interactive Roster Filter Bar */}
        <div className="mt-8 flex flex-col gap-4 border-y border-ink/15 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div
            role="tablist"
            aria-label="Filter roster members"
            className="flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const selected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`chamfer-btn inline-flex items-center gap-2 px-4 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    selected
                      ? 'bg-crimson text-bone shadow-[0_10px_22px_-8px_rgba(143,16,24,0.55)]'
                      : 'border border-ink/20 bg-ink/[0.04] text-ink/70 hover:border-crimson hover:text-crimson'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`text-[9px] ${
                      selected ? 'text-bone/80' : 'text-ink/40'
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ink/50">
            CLICK ANY CARD TO OPEN FULL DOSSIER
          </span>
        </div>

        {/* Showcase Stage */}
        {filter === 'all' && (
          <div className="perspective-stage mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-5 lg:items-center lg:gap-3.5 lg:py-8">
            {desktopAllOrder.map((player, index) => {
              const isCenterpiece = player.id === 'farhan';

              // Mobile priority puts Farhan first, then Riven, SAFuxo, Rafin, Speedy
              const orderClass =
                player.id === 'farhan'
                  ? 'order-1 lg:order-3'
                  : player.id === 'riven'
                  ? 'order-2 lg:order-1'
                  : player.id === 'safuxo'
                  ? 'order-3 lg:order-2'
                  : player.id === 'rafin'
                  ? 'order-4 lg:order-4'
                  : 'order-5 sm:col-span-2 sm:mx-auto sm:w-[calc(50%-0.625rem)] lg:order-5 lg:col-span-1 lg:mx-0 lg:w-full';

              const elevationClass = isCenterpiece
                ? 'lg:relative lg:z-30 lg:-translate-y-4 lg:scale-[1.06] lg:-rotate-[1.25deg] hover:lg:rotate-0 transition-transform duration-500'
                : index === 0 || index === 4
                ? 'lg:relative lg:z-10 lg:translate-y-2'
                : 'lg:relative lg:z-20';

              return (
                <div
                  key={player.id}
                  data-gsap-y={isCenterpiece ? '-16' : '12'}
                  className={`${orderClass} ${elevationClass}`}
                >
                  <PlayerCard
                    player={player}
                    onSelect={onSelectPlayer}
                    variant="collection"
                    isCenterpiece={isCenterpiece}
                    delayIndex={index}
                  />
                </div>
              );
            })}
          </div>
        )}

        {filter === 'active' && (
          <div className="perspective-stage mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 md:items-center lg:mt-12 lg:py-6">
            {desktopActiveOrder.map((player, index) => {
              const isCenterpiece = player.id === 'farhan';
              const orderClass =
                player.id === 'farhan'
                  ? 'order-1 md:order-2 md:z-20 md:-translate-y-4 md:scale-[1.05]'
                  : player.id === 'riven'
                  ? 'order-2 md:order-1'
                  : 'order-3 md:order-3';

              return (
                <div key={player.id} className={orderClass}>
                  <PlayerCard
                    player={player}
                    onSelect={onSelectPlayer}
                    variant="collection"
                    isCenterpiece={isCenterpiece}
                    delayIndex={index}
                  />
                </div>
              );
            })}
          </div>
        )}

        {filter === 'management' && (
          <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-2">
            {leadershipLineup.map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                onSelect={onSelectPlayer}
                variant="leadership"
                delayIndex={index}
              />
            ))}
          </div>
        )}

        {/* Closing Roster Strip */}
        <div className="mt-12 flex flex-col gap-3 border-t border-ink/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-3xl uppercase leading-none tracking-[-0.01em] text-ink sm:text-4xl">
            05 MEMBERS. ONE <span className="text-crimson">PARADOX.</span>
          </p>
          <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ink/45">
            RED PARADOX ESPORTS // OFFICIAL ROSTER
          </span>
        </div>
      </div>
    </section>
  );
}
