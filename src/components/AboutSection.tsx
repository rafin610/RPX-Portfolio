import { useRef } from 'react';
import { ArrowDownRight } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/brand';
import { PLAYERS } from '../data/team';
import { useGsapScrollChoreography } from '../hooks/useGsapScrollChoreography';
import { CrestMark } from './ui/CrestMark';
import { Marquee } from './ui/Marquee';
import { OniSeal } from './ui/OniSeal';
import { Reveal } from './ui/Reveal';
import { SectionTag } from './ui/SectionTag';

const ABOUT_CARDS = [
  ...ABOUT_CONTENT.pillars,
  {
    index: '04',
    title: 'THE PARADOX MANDATE',
    detail: `${BRAND.fullName} — ${BRAND.tagline}`,
  },
];

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  useGsapScrollChoreography(sectionRef);

  const riven = PLAYERS.find((player) => player.id === 'riven')!;
  const farhan = PLAYERS.find((player) => player.id === 'farhan')!;
  const safuxo = PLAYERS.find((player) => player.id === 'safuxo')!;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative isolate bg-bone px-2 py-4 text-bone sm:px-4 sm:py-6 lg:px-6 lg:py-8"
    >
      {/* Full-width Chamfered Deep Crimson Monolith matching Reference "About us" */}
      <div className="chamfer-band about-red-panel relative overflow-hidden shadow-[0_32px_80px_-24px_rgba(91,8,13,0.65)]">
        <div aria-hidden="true" className="oni-smoke-layer absolute inset-0" />
        <div
          aria-hidden="true"
          className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-20"
        />
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none absolute inset-0"
        />

        <CrestMark
          className="pointer-events-none absolute -left-24 top-1/3 h-[540px] w-[540px] opacity-[0.07]"
          imgClassName="mix-blend-screen"
        />
        <span
          aria-hidden="true"
          className="vertical-jp pointer-events-none absolute right-6 top-16 hidden font-jp text-7xl font-black tracking-[0.2em] text-bone/[0.08] lg:block"
        >
          紅蓮修羅
        </span>

        <div className="relative z-10 mx-auto max-w-[1480px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
          {/* Top Editorial Row: Oversized White "ABOUT US" + Organization Intro */}
          <Reveal>
            <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
              <div className="lg:col-span-6">
                <SectionTag index="01" surface="dark">
                  ORGANIZATION IDENTITY
                </SectionTag>
                <h2 className="headline-echo-bone mt-4 font-display uppercase leading-[0.8] tracking-[-0.025em] text-bone">
                  <span className="block text-[clamp(4.4rem,12vw,9.2rem)]">
                    ABOUT
                  </span>
                  <span className="block text-[clamp(4.4rem,12vw,9.2rem)] text-bone/95">
                    US<span className="text-ink/55">.</span>
                  </span>
                </h2>
              </div>

              <div className="lg:col-span-6 lg:pt-2">
                <div className="mb-4 flex items-center gap-3">
                  <OniSeal glyph="修" className="h-8 w-8 text-xs" />
                  <span className="font-mono text-[9px] uppercase tracking-[0.28em] text-bone/65">
                    {ABOUT_CONTENT.heading}
                  </span>
                </div>
                <div className="space-y-3.5 text-[14px] leading-relaxed text-bone/85 sm:text-[15px]">
                  {ABOUT_CONTENT.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>

          {/* Main Asymmetric Stage: 3-Warrior Composition Left + 2x2 Chamfered Bone Cards Right */}
          <div className="mt-10 grid items-end gap-10 lg:mt-8 lg:grid-cols-12 lg:gap-8">
            {/* Left/Center 3-Warrior Composition + Overlapping Off-White CTA */}
            <Reveal className="lg:col-span-7" y={30}>
              <div className="relative">
                <div className="relative h-[400px] sm:h-[490px] lg:h-[540px]">
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-[72%] bg-[radial-gradient(ellipse_at_50%_68%,rgba(10,10,10,0.62),transparent_70%)]"
                  />
                  <CrestMark
                    className="pointer-events-none absolute left-1/2 top-[44%] h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 opacity-[0.12]"
                    imgClassName="mix-blend-screen"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-4 top-6 select-none font-jp text-7xl font-black leading-none text-bone/[0.08] sm:text-9xl"
                  >
                    鬼
                  </span>

                  {/* Three-Warrior Layered Depth Composition */}
                  <div className="absolute inset-0 flex items-end justify-center">
                    <img
                      data-gsap-y="-16"
                      src={riven.image}
                      alt={`${riven.ign} — ${riven.role}`}
                      loading="lazy"
                      className="relative z-10 hidden h-[76%] w-auto max-w-[34%] -translate-y-2 object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.58)] sm:-mr-10 sm:block"
                    />
                    <img
                      data-gsap-y="18"
                      src={farhan.image}
                      alt={`${farhan.ign} — ${farhan.role}`}
                      loading="lazy"
                      className="relative z-20 h-[94%] w-auto max-w-[68%] object-contain object-bottom drop-shadow-[0_34px_46px_rgba(0,0,0,0.65)] sm:h-[100%] sm:max-w-[54%]"
                    />
                    <img
                      data-gsap-y="-12"
                      src={safuxo.image}
                      alt={`${safuxo.ign} — ${safuxo.role}`}
                      loading="lazy"
                      className="relative z-10 hidden h-[74%] w-auto max-w-[34%] -translate-y-2 object-contain object-bottom drop-shadow-[0_24px_30px_rgba(0,0,0,0.58)] sm:-ml-10 sm:block"
                    />
                  </div>

                  {/* Grounding crimson gradient */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-blood/90 via-blood/40 to-transparent"
                  />

                  {/* Overlapping Chamfered Off-White CTA matching reference bottom-left */}
                  <div className="absolute bottom-4 left-0 z-30 flex flex-wrap items-center gap-3 sm:bottom-6 sm:left-2">
                    <a
                      href="#roster"
                      className="chamfer-btn group inline-flex items-center justify-center gap-2.5 bg-bone px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-[0.16em] text-ink shadow-[0_18px_36px_rgba(10,10,10,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-ink hover:text-bone"
                    >
                      VIEW THE COLLECTION
                      <ArrowDownRight
                        className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                    <span className="chamfer-sm hidden border border-bone/25 bg-ink/70 px-3 py-2 font-mono text-[9px] uppercase tracking-[0.22em] text-bone/85 backdrop-blur-sm sm:inline-block">
                      THE FIVE OF PARADOX // 05
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right 2x2 Grid of Chamfered Off-White Info Cards (01 - 04) */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                {ABOUT_CARDS.map((card, index) => (
                  <Reveal key={card.index} delay={0.07 * index} y={24}>
                    <article className="chamfer-card group relative flex h-full flex-col justify-between bg-bone p-5 text-ink shadow-[0_22px_45px_-16px_rgba(10,10,10,0.52)] transition-transform duration-300 hover:-translate-y-1.5">
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <span className="font-mono text-xs font-bold tracking-[0.16em] text-crimson">
                            {card.index}
                          </span>
                          <span className="chamfer-sm inline-flex h-8 w-8 shrink-0 items-center justify-center bg-crimson p-1.5 text-bone transition-transform duration-300 group-hover:scale-105">
                            <CrestMark
                              className="h-full w-full"
                              imgClassName="brightness-0 invert"
                              alt=""
                            />
                          </span>
                        </div>

                        <h3 className="mt-4 font-condensed text-[1.25rem] font-extrabold uppercase leading-[1.08] tracking-[0.02em] text-ink">
                          {card.title}
                        </h3>
                        <p className="mt-2 text-[12.5px] leading-relaxed text-ink/70">
                          {card.detail}
                        </p>
                      </div>

                      <span
                        aria-hidden="true"
                        className="mt-4 block h-[2px] w-8 bg-crimson/40 transition-all duration-300 group-hover:w-full group-hover:bg-crimson"
                      />
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Crisp Editorial Marquee Footer inside the crimson monolith */}
        <Marquee
          items={[
            BRAND.fullName,
            BRAND.tagline,
            'COMPETITIVE ESPORTS ROSTER & MANAGEMENT',
            'PRECISION. AGGRESSION. IDENTITY.',
          ]}
          tone="ink"
          className="relative z-10 border-bone/15"
        />
      </div>
    </section>
  );
}
