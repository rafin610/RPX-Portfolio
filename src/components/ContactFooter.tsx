import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Facebook } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/brand';
import { CrestMark } from './ui/CrestMark';
import { Reveal } from './ui/Reveal';
import { SectionTag } from './ui/SectionTag';

export function ContactFooter() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <footer id="contact" className="relative isolate overflow-hidden bg-bone text-bone">
      {/* Chamfered Deep Crimson Contact Monolith */}
      <div className="px-2 pb-4 pt-2 sm:px-4 sm:pb-6 lg:px-6 lg:pb-8">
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
            className="pointer-events-none absolute -right-24 -top-28 h-[540px] w-[540px] opacity-[0.12]"
            imgClassName="mix-blend-screen"
          />
          <span
            aria-hidden="true"
            className="vertical-jp pointer-events-none absolute right-6 top-10 hidden font-jp text-6xl font-black tracking-[0.2em] text-bone/[0.12] lg:block"
          >
            結紅
          </span>

          <div className="relative z-10 mx-auto max-w-[1480px] px-5 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              <Reveal className="lg:col-span-7">
                <SectionTag index="05" surface="dark">
                  CONTACT &amp; OFFICIAL CHANNELS
                </SectionTag>

                <div className="mt-6 flex items-center gap-4">
                  <CrestMark
                    plate
                    alt="RED PARADOX Official Crest"
                    className="chamfer-sm h-14 w-14 sm:h-16 sm:w-16"
                  />
                  <div>
                    <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-bone/65">
                      {BRAND.fullName}
                    </p>
                    <p className="mt-1 font-condensed text-sm font-semibold uppercase tracking-[0.18em] text-bone/85">
                      {BRAND.tagline}
                    </p>
                  </div>
                </div>

                <h2 className="headline-echo-bone mt-5 font-display uppercase leading-[0.8] tracking-[-0.025em] text-bone">
                  <span className="block text-[clamp(3.4rem,8.2vw,7.4rem)]">
                    RED PARADOX
                  </span>
                  <span className="block text-[clamp(3.4rem,8.2vw,7.4rem)] text-bone/85">
                    ESPORTS<span className="text-ink/60">.</span>
                  </span>
                </h2>

                <p className="mt-5 max-w-xl font-condensed text-lg font-semibold uppercase tracking-[0.13em] text-bone/90 sm:text-xl">
                  {BRAND.tagline}
                </p>
              </Reveal>

              <Reveal className="lg:col-span-5" delay={0.1}>
                <div className="chamfer-card border border-bone/20 bg-ink/85 p-6 backdrop-blur-md shadow-[0_26px_55px_rgba(0,0,0,0.5)] sm:p-8">
                  <span className="font-mono text-[9px] font-medium uppercase tracking-[0.28em] text-ember">
                    OFFICIAL SOCIAL &amp; INQUIRIES
                  </span>
                  <h3 className="mt-2 font-display text-[1.9rem] uppercase leading-[0.95] tracking-[0.01em] text-bone sm:text-4xl">
                    CONNECT WITH MANAGEMENT
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-bone/70">
                    For official organization inquiries, competitive invitations,
                    and team updates, reach RED PARADOX ESPORTS through our
                    verified Facebook presence.
                  </p>

                  <a
                    href={BRAND.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chamfer-btn group mt-6 flex w-full items-center justify-between gap-4 bg-crimson px-5 py-4 font-condensed text-base font-bold uppercase tracking-[0.16em] text-bone transition-all duration-300 hover:bg-ember sm:text-lg"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Facebook className="h-4 w-4" aria-hidden="true" />
                      <span>OFFICIAL FACEBOOK PAGE</span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>

                  <div className="mt-5 flex items-center justify-between">
                    <span className="font-mono text-[8px] uppercase tracking-[0.24em] text-bone/45">
                      VERIFIED ORGANIZATION PAGE
                    </span>
                    <span aria-hidden="true" className="mx-4 h-px flex-1 bg-bone/15" />
                    <span className="font-jp text-sm text-bone/40">紅</span>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>

      {/* Pure Black Closing Footer Bar */}
      <div className="relative overflow-hidden bg-ink">
        <CrestMark className="pointer-events-none absolute -bottom-36 right-[-5%] h-[480px] w-[480px] opacity-[0.045]" />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-10 left-1/2 hidden -translate-x-1/2 select-none whitespace-nowrap font-display text-[15vw] uppercase leading-none text-bone/[0.035] lg:block"
        >
          RED PARADOX
        </span>

        <div className="relative z-10 mx-auto max-w-[1520px] px-5 py-8 sm:px-8 lg:px-10">
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <p className="max-w-md text-center font-mono text-[9px] uppercase leading-relaxed tracking-[0.2em] text-bone/50 sm:text-left">
              &copy; {new Date().getFullYear()} {BRAND.fullName}. ALL RIGHTS
              RESERVED.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="link-line font-mono text-[9px] uppercase tracking-[0.2em] text-bone/60 transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              ))}

              <motion.a
                href="#hero"
                aria-label="Back to top"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.2 }}
                className="chamfer-sm inline-flex h-9 w-9 items-center justify-center bg-crimson text-bone transition-colors hover:bg-ember"
              >
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
