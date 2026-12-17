import { Suspense, lazy, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { BRAND } from '../data/brand';
import { useGsapScrollChoreography } from '../hooks/useGsapScrollChoreography';
import { WebGLErrorBoundary } from './three/WebGLErrorBoundary';
import { useWebGLSupport } from './three/useWebGLSupport';
import type { PointerCoords } from './three/HeroOniStage3D';
import { CrestMark } from './ui/CrestMark';
import { Marquee } from './ui/Marquee';
import { OniSeal } from './ui/OniSeal';
import { Reveal } from './ui/Reveal';
import { SectionTag } from './ui/SectionTag';

const LazyJerseyStage3D = lazy(() => import('./three/JerseyStage3D'));

const JERSEY_SPECS = [
  {
    label: 'CHEST IDENTITY',
    value: 'Official RED PARADOX Crest Emblem',
  },
  {
    label: 'VISUAL MOTIF',
    value: 'Razor-Wing Crimson & Obsidian Geometry',
  },
  {
    label: 'COLORWAY',
    value: 'Deep Obsidian • Crimson Red • Crisp White',
  },
] as const;

/**
 * Dark obsidian & crimson official kit showcase with Three.js 3D orbital stage
 * and interactive pointer-driven jersey tilt.
 */
export function JerseyShowcase() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const pointerRef = useRef<PointerCoords>({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();
  const webGLSupported = useWebGLSupport();
  const [hovered, setHovered] = useState(false);

  useGsapScrollChoreography(sectionRef);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 22,
  });
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 22,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
    pointerRef.current.x = nx * 2;
    pointerRef.current.y = -ny * 2;
  };

  const resetPointer = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
  };

  return (
    <section
      id="jersey"
      ref={sectionRef}
      className="relative isolate overflow-hidden bg-ink py-20 text-bone sm:py-24 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_24%_52%,rgba(143,16,24,0.34),transparent_52%)]"
      />
      <div
        aria-hidden="true"
        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-25"
      />
      <CrestMark
        className="pointer-events-none absolute -left-28 bottom-0 h-[580px] w-[580px] opacity-[0.06]"
        imgClassName="mix-blend-screen"
      />
      <span
        aria-hidden="true"
        className="vertical-jp pointer-events-none absolute right-5 top-24 hidden font-jp text-7xl font-black tracking-[0.18em] text-bone/[0.07] lg:block"
      >
        装備紅蓮
      </span>

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 sm:px-8 lg:px-10">
        <Reveal>
          <SectionTag index="03" surface="dark">
            OFFICIAL UNIFORM
          </SectionTag>
          <h2 className="headline-echo-bone mt-5 font-display uppercase leading-[0.8] tracking-[-0.025em] text-bone">
            <span className="block text-[clamp(3.8rem,9.2vw,8.6rem)]">
              BUILT FOR
            </span>
            <span className="block text-[clamp(3.8rem,9.2vw,8.6rem)]">
              THE <span className="text-ember">ARENA.</span>
            </span>
          </h2>
        </Reveal>

        <div className="mt-10 grid items-center gap-10 lg:mt-14 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Chamfered 3D Studio Stage */}
          <Reveal className="lg:col-span-7" y={30}>
            <div
              onPointerMove={handlePointerMove}
              onPointerEnter={() => setHovered(true)}
              onPointerLeave={resetPointer}
              className="chamfer-band dark-red-panel perspective-stage group relative flex min-h-[440px] items-center justify-center overflow-hidden p-5 shadow-[0_32px_70px_-24px_rgba(143,16,24,0.45)] sm:min-h-[560px] sm:p-8 lg:min-h-[620px]"
            >
              <div
                aria-hidden="true"
                className="oni-smoke-layer pointer-events-none absolute inset-0"
              />
              <div
                aria-hidden="true"
                className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-25"
              />
              <div
                aria-hidden="true"
                className="bg-halftone pointer-events-none absolute inset-0 opacity-[0.06]"
              />
              <CrestMark
                className="pointer-events-none absolute left-1/2 top-1/2 h-[84%] w-[84%] -translate-x-1/2 -translate-y-1/2 opacity-[0.1]"
                imgClassName="mix-blend-screen"
              />

              {/* Three.js Orbital Stage */}
              {webGLSupported && (
                <WebGLErrorBoundary>
                  <Suspense fallback={null}>
                    <LazyJerseyStage3D
                      pointerRef={pointerRef}
                      className="absolute inset-0 h-full w-full"
                    />
                  </Suspense>
                </WebGLErrorBoundary>
              )}

              <motion.div
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: hovered ? [1.04, 1.1, 1.04] : [1, 1.05, 1],
                        opacity: hovered ? 0.9 : 0.62,
                      }
                }
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute left-1/2 top-1/2 h-[74%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,240,237,0.22)_0%,rgba(143,16,24,0.32)_44%,transparent_72%)] blur-3xl"
              />

              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 select-none font-display text-[6.5rem] leading-none text-bone/[0.09] sm:text-[9.5rem]"
              >
                03
              </span>

              <OniSeal
                glyph="紅"
                className="absolute right-6 top-6 z-20 h-11 w-11 text-base sm:right-8 sm:top-8 sm:h-12 sm:w-12 sm:text-lg"
              />

              <motion.div
                data-gsap-y="-16"
                style={
                  prefersReducedMotion
                    ? undefined
                    : {
                        rotateX,
                        rotateY,
                        transformPerspective: 1100,
                      }
                }
                className="relative z-10 flex items-center justify-center"
              >
                <img
                  src={BRAND.jerseyMockup}
                  alt="Official RED PARADOX ESPORTS Team Jersey Mockup"
                  loading="lazy"
                  className="max-h-[360px] w-auto select-none object-contain drop-shadow-[0_34px_46px_rgba(0,0,0,0.82)] transition-transform duration-500 group-hover:scale-[1.03] sm:max-h-[470px] lg:max-h-[520px]"
                />
              </motion.div>

              <div className="pointer-events-none absolute inset-x-6 bottom-5 z-20 flex items-center justify-between gap-3 sm:inset-x-8">
                <span className="chamfer-sm border border-bone/20 bg-ink/70 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.24em] text-bone/75 backdrop-blur-sm">
                  OFFICIAL TEAM KIT
                </span>
                <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-bone/70">
                  RED PARADOX EDITION
                </span>
              </div>
            </div>
          </Reveal>

          {/* Kit Narrative & Chamfered Spec Plates */}
          <Reveal className="lg:col-span-5" delay={0.1} y={26}>
            <div className="flex items-center gap-3">
              <OniSeal glyph="装" className="h-9 w-9 text-sm" />
              <span className="font-mono text-[9px] font-medium uppercase tracking-[0.3em] text-bone/55">
                THE OFFICIAL MATCH KIT
              </span>
            </div>

            <p className="mt-5 text-[15px] leading-relaxed text-bone/75 sm:text-base">
              The official RED PARADOX ESPORTS jersey unites sharp crimson
              strike geometry with a disciplined obsidian and white match
              silhouette—worn across both our competitive roster and founding
              leadership.
            </p>

            <dl className="mt-7 space-y-3">
              {JERSEY_SPECS.map((spec, index) => (
                <div
                  key={spec.label}
                  className="chamfer-sm border border-bone/10 bg-coal px-5 py-4 transition-colors duration-300 hover:border-crimson"
                >
                  <dt className="flex items-center gap-3 font-mono text-[9px] font-medium uppercase tracking-[0.22em] text-bone/50">
                    <span className="font-bold text-ember">0{index + 1}</span>
                    {spec.label}
                  </dt>
                  <dd className="mt-1.5 font-condensed text-base font-bold uppercase tracking-[0.05em] text-bone sm:text-lg">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="chamfer-sm mt-6 flex flex-wrap items-center gap-4 border border-bone/15 bg-coal/70 px-5 py-4">
              <CrestMark plate className="h-11 w-11" />
              <div>
                <p className="font-mono text-[8px] uppercase tracking-[0.26em] text-bone/45">
                  OFFICIAL TEAM BRANDING
                </p>
                <p className="mt-1 font-condensed text-sm font-bold uppercase tracking-[0.1em] text-bone">
                  {BRAND.fullName}
                </p>
              </div>
              <span
                aria-hidden="true"
                className="ml-auto hidden h-8 w-px bg-bone/15 sm:block"
              />
              <span className="hidden font-jp text-lg font-bold text-ember sm:block">
                紅
              </span>
            </div>
          </Reveal>
        </div>
      </div>

      <Marquee
        items={[
          'OFFICIAL TEAM BRANDING',
          'RED PARADOX EDITION',
          BRAND.tagline,
          'OFFICIAL MATCH KIT',
        ]}
        tone="crimson"
        speed="slow"
        className="relative z-10 mt-16 border-bone/10 sm:mt-20"
      />
    </section>
  );
}
