import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight, Facebook, Mail, Menu, Shield, X } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/brand';
import { CrestMark } from './ui/CrestMark';
import { OniSeal } from './ui/OniSeal';

const NAV_ITEMS = [{ label: 'Home', href: '#hero' }, ...NAV_LINKS];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.querySelector<HTMLElement>(item.href)
    ).filter((section): section is HTMLElement => Boolean(section));

    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      const probe = window.scrollY + window.innerHeight * 0.38;
      let current = '#hero';
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probe) current = `#${section.id}`;
      }
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4
      ) {
        current = '#contact';
      }
      setActiveHref(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          mobileOpen
            ? 'border-b border-bone/10 bg-ink/95 text-bone backdrop-blur-xl'
            : scrolled
            ? 'border-b border-bone/10 bg-ink/95 text-bone backdrop-blur-xl shadow-[0_12px_32px_rgba(10,10,10,0.35)]'
            : 'border-b border-transparent bg-transparent text-ink'
        }`}
      >
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="absolute inset-x-0 top-0 h-[2px] origin-left bg-gradient-to-r from-blood via-ember to-crimson"
        />

        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex max-w-[1520px] items-center justify-between gap-4 px-5 transition-all duration-300 sm:px-8 lg:px-10 ${
            scrolled ? 'h-16 lg:h-[68px]' : 'h-[74px] lg:h-[82px]'
          }`}
        >
          {/* Brand lockup — dark ink over off-white hero top, bone when scrolled or drawer open */}
          <a
            href="#hero"
            className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember"
            aria-label="RED PARADOX Home"
          >
            <CrestMark
              plate
              alt="RED PARADOX crest"
              className={`h-10 w-10 transition-transform duration-300 group-hover:scale-105 lg:h-11 lg:w-11 ${
                scrolled || mobileOpen
                  ? 'border-bone/20 bg-crimson/30'
                  : 'border-crimson/30 bg-crimson/10'
              }`}
            />
            <span className="leading-none">
              <span
                className={`block font-display text-[1.25rem] uppercase tracking-[0.04em] transition-colors sm:text-[1.35rem] ${
                  scrolled || mobileOpen ? 'text-bone' : 'text-ink'
                }`}
              >
                RED{' '}
                <span className={scrolled || mobileOpen ? 'text-ember' : 'text-crimson'}>
                  PARADOX
                </span>
              </span>
              <span
                className={`mt-1 block font-mono text-[8px] uppercase tracking-[0.34em] transition-colors ${
                  scrolled || mobileOpen ? 'text-bone/60' : 'text-ink/55'
                }`}
              >
                ESPORTS ORG
              </span>
            </span>
          </a>

          {/* Centered dark chamfered navigation dock matching reference top bar */}
          <div className="chamfer-sm hidden items-center gap-1 border border-bone/10 bg-ink px-2 py-1.5 shadow-[0_12px_30px_rgba(10,10,10,0.22)] lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeHref === item.href;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? 'location' : undefined}
                  className={`chamfer-sm px-3.5 py-1.5 font-condensed text-[13px] font-semibold uppercase tracking-[0.16em] transition-all duration-300 ${
                    isActive
                      ? 'bg-crimson text-bone'
                      : 'text-bone/70 hover:bg-bone/10 hover:text-bone'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right action buttons — bone square chamfered badges matching reference top-right */}
          <div className="flex items-center gap-2">
            <a
              href={BRAND.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="RED PARADOX Official Facebook Page"
              title="Official Facebook Page"
              className={`chamfer-sm hidden h-9 w-9 items-center justify-center transition-all duration-300 sm:inline-flex ${
                scrolled
                  ? 'border border-bone/20 bg-coal text-bone hover:border-ember hover:bg-crimson'
                  : 'bg-bone text-ink shadow-[0_6px_18px_rgba(10,10,10,0.24)] hover:bg-ink hover:text-bone'
              }`}
            >
              <Facebook className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#roster"
              aria-label="Jump to Roster Collection"
              title="View Roster"
              className={`chamfer-sm hidden h-9 w-9 items-center justify-center transition-all duration-300 sm:inline-flex ${
                scrolled
                  ? 'border border-bone/20 bg-coal text-bone hover:border-ember hover:bg-crimson'
                  : 'bg-bone text-ink shadow-[0_6px_18px_rgba(10,10,10,0.24)] hover:bg-ink hover:text-bone'
              }`}
            >
              <Shield className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              aria-label="Jump to Contact"
              title="Contact Management"
              className={`chamfer-sm hidden h-9 w-9 items-center justify-center transition-all duration-300 lg:inline-flex ${
                scrolled
                  ? 'border border-bone/20 bg-coal text-bone hover:border-ember hover:bg-crimson'
                  : 'bg-bone text-ink shadow-[0_6px_18px_rgba(10,10,10,0.24)] hover:bg-ink hover:text-bone'
              }`}
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="chamfer-sm inline-flex h-10 w-10 items-center justify-center bg-crimson text-bone shadow-[0_8px_20px_rgba(143,16,24,0.35)] transition-colors hover:bg-blood lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Full-Screen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24 }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-ink px-6 pb-9 pt-24 lg:hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(168deg,#8F1018_0%,#5B080D_28%,#0A0A0A_64%,#0A0A0A_100%)]"
            />
            <CrestMark
              className="pointer-events-none absolute -right-24 top-20 h-[360px] w-[360px] opacity-[0.09]"
              imgClassName="mix-blend-screen"
            />
            <div
              aria-hidden="true"
              className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-35"
            />

            <div className="relative">
              <div className="flex items-center gap-3">
                <OniSeal glyph="鬼" className="h-8 w-8 text-sm" />
                <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-bone/70">
                  NAVIGATION // RPX
                </p>
              </div>

              <ul className="mt-6 divide-y divide-bone/10 border-y border-bone/10">
                {NAV_ITEMS.map((item, idx) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * idx, duration: 0.28 }}
                  >
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="group flex items-center justify-between py-4 active:text-ember"
                    >
                      <span
                        className={`font-display text-[2.4rem] uppercase leading-none tracking-[0.02em] transition-colors group-hover:text-ember ${
                          activeHref === item.href ? 'text-ember' : 'text-bone'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-[10px] tracking-[0.2em] text-bone/45">
                        0{idx + 1}
                      </span>
                    </a>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="relative mt-10 space-y-4">
              <a
                href={BRAND.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="chamfer-btn flex w-full items-center justify-between bg-crimson px-5 py-4 font-condensed text-base font-semibold uppercase tracking-[0.18em] text-bone transition-colors hover:bg-ember"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Facebook className="h-4 w-4" aria-hidden="true" />
                  Official Facebook Page
                </span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-center font-mono text-[9px] uppercase tracking-[0.28em] text-bone/50">
                {BRAND.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
