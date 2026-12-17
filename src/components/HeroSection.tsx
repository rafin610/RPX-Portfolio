import { Suspense, lazy, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import { ABOUT_CONTENT, BRAND } from '../data/brand';
import { PLAYERS } from '../data/team';
import { useGsapScrollChoreography } from '../hooks/useGsapScrollChoreography';
import { ParticleAtmosphere } from './ParticleAtmosphere';
import { WebGLErrorBoundary } from './three/WebGLErrorBoundary';
import { useWebGLSupport } from './three/useWebGLSupport';
import type { PointerCoords } from './three/HeroOniStage3D';
import { CrestMark } from './ui/CrestMark';
import { OniSeal } from './ui/OniSeal';

const LazyHeroOniStage3D = lazy(() => import('./three/HeroOniStage3D'));

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();
  const webGLSupported = useWebGLSupport();

  useGsapScrollChoreography(sectionRef);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const charX = useSpring(useTransform(mouseX, [-1, 1], [-14, 14]), {
    stiffness: 130,
    damping: 22,
  });
  const charY = useSpring(useTransform(mouseY, [-1, 1], [-10, 10]), {
    stiffness: 130,
    damping: 22,
  });
  const badgeX = useSpring(useTransform(mouseX, [-1, 1], [16, -16]), {
    stiffness: 140,
    damping: 24,
  });
  const badgeY = useSpring(useTransform(mouseY, [-1, 1], [12, -12]), {
    stiffness: 140,
    damping: 24,
  });
  const stageRotateY = useSpring(useTransform(mouseX, [-1, 1], [-3.5, 3.5]), {
    stiffness: 120,
    damping: 24,
  });
  const stageRotateX = useSpring(useTransform(mouseY, [-1, 1], [2.5, -2.5]), {
    stiffness: 120,
    damping: 24,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = nx;
    pointerRef.current.y = -ny;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    mouseX.set(0);
    mouseY.set(0);
  };

  const heroPlayer = PLAYERS.find((player) => player.id === 'rafin')!;
  const activeCount = PLAYERS.filter((p) => p.category === 'active').length;
  const managementCount = PLAYERS.filter((p) => p.category === 'management').length;

  const telemetryPins = [
    {
      value: String(PLAYERS.length).padStart(2, '0'),
      label: 'WARRIORS',
      posClass: 'right-[12%] top-[14%] sm:right-[18%] lg:right-[20%] lg:top-[16%]',
    },
    {
      value: String(activeCount).padStart(2, '0'),
      label: 'ACTIVE',
      posClass: 'left-[4%] top-[44%] sm:left-[7%] lg:left-[8%] lg:top-[48%]',
    },
    {
      value: String(managementCount).padStart(2, '0'),
      label: 'FOUNDERS',
      posClass: 'right-[4%] top-[56%] sm:right-[6%] lg:right-[9%] lg:top-[58%]',
    },
    {
      value: heroPlayer.index,
      label: 'FOUNDER',
      posClass: 'right-[18%] top-[36%] hidden sm:block lg:right-[11%] lg:top-[32%]',
    },
  ];

  // Highlight "RED PARADOX ESPORTS" inside existing paragraph without modifying data text
  const introText = ABOUT_CONTENT.paragraphs[0];
  const brandPrefix = 'RED PARADOX ESPORTS';
  const introTail = introText.startsWith(brandPrefix)
    ? introText.slice(brandPrefix.length)
    : introText;

  return (
    <section
      id="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative isolate overflow-hidden bg-bone text-ink"
    >
      {/* Subtle architectural paper texture & light editorial grid matching reference canvas */}
      <div
        aria-hidden="true"
        className="bg-editorial-grid-ink pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none absolute inset-0"
      />

      {/* Desktop Right-Half Deep Crimson 3D Stage Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-4 right-4 hidden w-[53%] lg:block xl:right-6 xl:w-[54%]"
      >
        <div
          data-gsap-scale="1.03"
          className="chamfer-hero-stage hero-red-panel relative h-full w-full overflow-hidden shadow-[0_32px_70px_-24px_rgba(91,8,13,0.55)]"
        >
          <div className="oni-smoke-layer absolute inset-0" />
          <div className="bg-editorial-grid absolute inset-0 opacity-25" />
          <div className="bg-halftone absolute inset-0 opacity-[0.06]" />
          <CrestMark
            className="absolute left-1/2 top-[48%] h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
            imgClassName="mix-blend-screen"
          />

          {/* Three.js WebGL stage on desktop */}
          {webGLSupported ? (
            <WebGLErrorBoundary
              fallback={<ParticleAtmosphere density={28} className="opacity-75" />}
            >
              <Suspense fallback={null}>
                <LazyHeroOniStage3D
                  pointerRef={pointerRef}
                  className="absolute inset-0 h-full w-full"
                />
              </Suspense>
            </WebGLErrorBoundary>
          ) : (
            <ParticleAtmosphere density={28} className="opacity-75" />
          )}

          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ink/65 via-ink/20 to-transparent" />
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="relative z-10 mx-auto grid max-w-[1520px] grid-cols-1 gap-7 px-5 pb-12 pt-28 sm:px-8 sm:pb-16 sm:pt-28 lg:min-h-[calc(100svh-1rem)] lg:grid-cols-12 lg:items-center lg:gap-x-6 lg:px-10 lg:pb-10 lg:pt-24">
        {/* LEFT COLUMN: Heavy Editorial Typography, CTA, Legend Card, Japanese Calligraphy */}
        <div
          data-gsap-y="-22"
          className="relative z-20 flex flex-col justify-between lg:col-span-6 lg:py-4 xl:col-span-5"
        >
          <div>
            {/* Eyebrow stamp */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-3 flex items-center gap-2.5 sm:mb-4"
            >
              <span className="h-2 w-2 bg-crimson" />
              <span className="font-mono text-[9px] font-semibold uppercase tracking-[0.28em] text-ink/65 sm:text-[10px]">
                OFFICIAL ESPORTS ORGANIZATION // RPX
              </span>
            </motion.div>

            {/* Reference-inspired oversized stacked headline with inline crimson emblem */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="font-display uppercase leading-[0.8] tracking-[-0.025em] text-ink">
                <span className="hero-title-ink-shadow block text-[clamp(4.8rem,15vw,9.4rem)] lg:text-[clamp(5.2rem,8.4vw,8.4rem)]">
                  RED
                </span>
                <span className="mt-1 flex items-center gap-3 sm:gap-4">
                  <span className="chamfer-sm inline-flex h-[clamp(3.1rem,8.5vw,5.4rem)] w-[clamp(3.1rem,8.5vw,5.4rem)] shrink-0 items-center justify-center bg-crimson/10 p-1.5 ring-1 ring-crimson/35">
                    <CrestMark className="h-full w-full" alt="" />
                  </span>
                  <span className="hero-title-ink-shadow block text-[clamp(3.5rem,11.8vw,7.1rem)] lg:text-[clamp(3.9rem,6.6vw,6.7rem)]">
                    PARADOX<span className="text-crimson">.</span>
                  </span>
                </span>
              </h1>

              <div className="mt-3 flex items-center justify-between gap-3 border-b border-ink/15 pb-3">
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-ink/65">
                  {BRAND.tagline}
                </span>
                <span className="font-jp text-xs font-bold tracking-[0.18em] text-crimson">
                  紅の逆説
                </span>
              </div>
            </motion.div>

            {/* Editorial intro paragraph with crimson brand emphasis */}
            <motion.p
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[31rem] text-[14px] leading-relaxed text-ink/75 sm:text-[15px]"
            >
              {introText.startsWith(brandPrefix) ? (
                <>
                  <strong className="font-bold text-crimson">{brandPrefix}</strong>
                  {introTail}
                </>
              ) : (
                introText
              )}
            </motion.p>

            {/* Primary & Secondary Chamfered CTAs */}
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <a
                href="#roster"
                className="chamfer-btn group inline-flex items-center justify-center gap-2.5 bg-crimson px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-[0.16em] text-bone shadow-[0_14px_30px_-10px_rgba(143,16,24,0.55)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-blood"
              >
                MEET THE ROSTER
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#about"
                className="chamfer-btn group inline-flex items-center justify-center gap-2.5 border border-ink/25 bg-ink/[0.04] px-6 py-3.5 font-condensed text-base font-bold uppercase tracking-[0.16em] text-ink transition-all duration-300 hover:border-crimson hover:bg-ink hover:text-bone"
              >
                THE PARADOX STORY
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </motion.div>
          </div>

          {/* Bottom-Left Chamfered Dark Crimson Legend Card + Japanese Calligraphy Anchor */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between"
          >
            <a
              href={`#player/${heroPlayer.id}`}
              className="chamfer-card dark-red-panel group relative flex min-h-[132px] flex-1 items-center justify-between overflow-hidden p-4 text-bone shadow-[0_24px_45px_-16px_rgba(91,8,13,0.65)] transition-transform duration-300 hover:-translate-y-1 sm:max-w-[350px] sm:p-5"
            >
              <div
                aria-hidden="true"
                className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-20"
              />
              <div className="relative z-10 pr-24">
                <span className="block font-mono text-[8px] font-semibold uppercase tracking-[0.22em] text-ember">
                  {heroPlayer.code}
                </span>
                <p className="mt-1 font-display text-2xl uppercase leading-[0.95] tracking-[0.02em] text-bone sm:text-[1.7rem]">
                  {heroPlayer.ign}
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <span className="chamfer-sm inline-flex h-8 w-8 shrink-0 items-center justify-center bg-bone p-1">
                    <CrestMark className="h-full w-full" alt="" />
                  </span>
                  <span className="font-mono text-[8px] uppercase leading-tight tracking-[0.16em] text-bone/80">
                    {heroPlayer.role}
                  </span>
                </div>
              </div>

              <img
                src={heroPlayer.image}
                alt={`${heroPlayer.ign} — ${heroPlayer.role}`}
                className="pointer-events-none absolute -bottom-2 right-1 z-10 h-[126px] w-auto object-contain object-bottom drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)] transition-transform duration-500 group-hover:scale-105"
              />
            </a>

            {/* Large Japanese brush-serif anchor matching reference bottom-left */}
            <div className="flex items-center justify-between gap-3 sm:flex-col sm:items-end">
              <span
                aria-hidden="true"
                className="select-none font-jp text-2xl font-black tracking-[0.14em] text-ink/85 sm:text-3xl"
              >
                紅の逆説
              </span>
              <span className="font-mono text-[8px] uppercase tracking-[0.26em] text-ink/45">
                EST. RPX // 05
              </span>
            </div>
          </motion.div>
        </div>

        {/* RIGHT COLUMN: Interactive 3D Character & Telemetry Stage */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="perspective-stage relative z-20 lg:col-span-6 xl:col-span-7"
        >
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    rotateY: stageRotateY,
                    rotateX: stageRotateX,
                    transformStyle: 'preserve-3d',
                  }
            }
            className="relative mx-auto h-[460px] w-full max-w-[540px] sm:h-[540px] lg:h-[calc(100svh-7.5rem)] lg:max-h-[760px] lg:min-h-[540px] lg:max-w-none"
          >
            {/* Mobile crimson chamfered monolith background */}
            <div
              aria-hidden="true"
              className="chamfer-hero-stage hero-red-panel absolute inset-0 overflow-hidden shadow-[0_24px_55px_-18px_rgba(91,8,13,0.65)] lg:hidden"
            >
              <div className="oni-smoke-layer absolute inset-0" />
              <div className="bg-editorial-grid absolute inset-0 opacity-25" />
              <CrestMark
                className="absolute left-1/2 top-1/2 h-[92%] w-[92%] -translate-x-1/2 -translate-y-1/2 opacity-[0.11]"
                imgClassName="mix-blend-screen"
              />
              {!webGLSupported && (
                <ParticleAtmosphere density={18} className="opacity-70" />
              )}
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-ink/70 via-ink/20 to-transparent" />
            </div>

            {/* Vertical Japanese Kanji watermark behind character */}
            <span
              aria-hidden="true"
              className="vertical-jp pointer-events-none absolute right-5 top-12 z-10 select-none font-jp text-4xl font-black tracking-[0.2em] text-bone/15 sm:text-5xl lg:right-8 lg:top-16"
            >
              修羅鬼
            </span>

            {/* Hero Character Cutout — breaks above stage rim for dramatic 3D poster overlap */}
            <motion.div
              data-gsap-y="26"
              style={
                prefersReducedMotion
                  ? undefined
                  : { x: charX, y: charY }
              }
              className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex h-[94%] items-end justify-center lg:h-[98%]"
            >
              <img
                src={heroPlayer.image}
                alt={`${heroPlayer.ign} — ${heroPlayer.role}`}
                className="h-full w-auto max-w-[96%] select-none object-contain object-bottom drop-shadow-[0_32px_42px_rgba(0,0,0,0.65)]"
              />
            </motion.div>

            {/* Floating Dark Translucent Telemetry Tags (authentic RPX metrics) */}
            {telemetryPins.map((pin) => (
              <motion.div
                key={pin.label}
                style={
                  prefersReducedMotion
                    ? undefined
                    : { x: badgeX, y: badgeY }
                }
                className={`chamfer-sm pointer-events-none absolute z-30 border border-bone/25 bg-ink/80 px-3 py-2 text-center backdrop-blur-md shadow-[0_14px_28px_rgba(0,0,0,0.4)] ${pin.posClass}`}
              >
                <span className="block font-display text-lg leading-none text-bone sm:text-xl">
                  {pin.value}
                </span>
                <span className="mt-1 block font-mono text-[7px] uppercase tracking-[0.22em] text-bone/70">
                  {pin.label}
                </span>
              </motion.div>
            ))}

            {/* Bottom-Left Player Identity Badge */}
            <a
              href={`#player/${heroPlayer.id}`}
              className="chamfer-sm group absolute bottom-3 left-3 z-30 max-w-[270px] border border-bone/20 bg-ink/85 px-4 py-3 text-bone backdrop-blur-md transition-colors hover:border-ember sm:bottom-5 sm:left-5"
            >
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-ember" />
                <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-bone/70">
                  {heroPlayer.index} // {heroPlayer.role}
                </span>
              </div>
              <p className="mt-1.5 font-display text-2xl uppercase leading-none text-bone transition-colors group-hover:text-ember">
                {heroPlayer.ign}
              </p>
              <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.22em] text-ember">
                {heroPlayer.code}
              </p>
            </a>

            {/* Bottom-Right Off-White Mini Showcase Card matching reference */}
            <a
              href={`#player/${heroPlayer.id}`}
              aria-label={`Inspect ${heroPlayer.ign} dossier`}
              className="chamfer-card group absolute bottom-3 right-3 z-30 flex flex-col items-center justify-between border border-ink/15 bg-bone p-2.5 text-ink shadow-[0_18px_36px_rgba(0,0,0,0.45)] transition-transform duration-300 hover:-translate-y-1 sm:bottom-5 sm:right-5 sm:p-3"
            >
              <div className="flex w-full items-center justify-between gap-2">
                <OniSeal glyph="王" className="h-5 w-5 text-[9px]" />
                <ArrowUpRight className="h-3.5 w-3.5 text-crimson transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <CrestMark className="my-1.5 h-10 w-10 sm:h-12 sm:w-12" alt="" />
              <span className="font-mono text-[7px] font-semibold uppercase tracking-[0.22em] text-ink/75">
                RPX // {heroPlayer.index}
              </span>
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Subtle Scroll Cue */}
      <motion.a
        href="#about"
        aria-label="Scroll to About RED PARADOX"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute bottom-3 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.3em] text-ink/50 transition-colors hover:text-crimson lg:inline-flex"
      >
        <span>SCROLL</span>
        <ChevronDown className="h-3.5 w-3.5 text-crimson" aria-hidden="true" />
      </motion.a>
    </section>
  );
}
