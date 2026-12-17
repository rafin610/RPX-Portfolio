import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, type GalleryItem } from '../data/gallery';
import { CrestMark } from './ui/CrestMark';
import { Reveal } from './ui/Reveal';
import { SectionTag } from './ui/SectionTag';

type FilterCategory = 'All' | GalleryItem['category'];

const CATEGORIES: FilterCategory[] = [
  'All',
  'Brand Identity',
  'Official Kit',
  'Roster Portrait',
];

/**
 * Off-white visual archive with chamfered dark/crimson cards, category filtering,
 * and preserved portalled lightbox with keyboard navigation.
 */
export function GallerySection() {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem =
    activeIndex !== null ? visibleItems[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const handleFilterChange = (category: FilterCategory) => {
    setActiveIndex(null);
    setFilter(category);
  };

  return (
    <section
      id="gallery"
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
      <CrestMark className="pointer-events-none absolute -left-24 top-20 h-[440px] w-[440px] opacity-[0.05]" />
      <span
        aria-hidden="true"
        className="vertical-jp pointer-events-none absolute right-5 top-24 hidden font-jp text-6xl font-black tracking-[0.2em] text-ink/[0.06] xl:block"
      >
        記録紅
      </span>

      <div className="relative z-10 mx-auto max-w-[1520px] px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-28">
        <Reveal>
          <SectionTag index="04" surface="light">
            VISUAL ARCHIVE
          </SectionTag>

          <div className="mt-5 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-crimson">
                OFFICIAL ASSETS // RPX
              </p>
              <h2 className="headline-echo mt-2 font-display uppercase leading-[0.82] tracking-[-0.025em] text-ink">
                <span className="block text-[clamp(3.6rem,9.2vw,8.4rem)]">
                  TEAM <span className="text-crimson">GALLERY.</span>
                </span>
              </h2>
            </div>

            <div className="max-w-xl lg:pb-1">
              <p className="mb-3 font-mono text-[9px] font-medium uppercase tracking-[0.24em] text-ink/50">
                FILTER BY CATEGORY
              </p>
              <div
                role="tablist"
                aria-label="Gallery category filter"
                className="flex flex-wrap gap-2"
              >
                {CATEGORIES.map((category) => {
                  const selected = filter === category;

                  return (
                    <button
                      key={category}
                      role="tab"
                      aria-selected={selected}
                      type="button"
                      onClick={() => handleFilterChange(category)}
                      className={`chamfer-btn px-4 py-2 font-mono text-[9.5px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                        selected
                          ? 'bg-crimson text-bone shadow-[0_10px_22px_-8px_rgba(143,16,24,0.55)]'
                          : 'border border-ink/20 bg-ink/[0.04] text-ink/65 hover:border-crimson hover:text-crimson'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Chamfered Archive Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleItems.map((item, index) => {
            const isKeyArt = item.id === 'brand-key-art';
            const isRosterPortrait = item.category === 'Roster Portrait';

            return (
              <motion.button
                key={item.id}
                layout
                type="button"
                data-interactive="true"
                onClick={() => setActiveIndex(index)}
                initial={
                  prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }
                }
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.05, 0.25),
                }}
                className={`chamfer-card group relative flex flex-col overflow-hidden bg-ink text-left text-bone shadow-[0_22px_45px_-18px_rgba(10,10,10,0.45)] transition-transform duration-300 hover:-translate-y-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
                  isKeyArt ? 'sm:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative flex w-full items-center justify-center overflow-hidden ${
                    isKeyArt
                      ? 'h-[310px] sm:h-[370px] lg:h-[410px]'
                      : 'h-[310px] sm:h-[330px] lg:h-[350px]'
                  } ${
                    isKeyArt
                      ? 'dark-red-panel'
                      : 'bg-[linear-gradient(165deg,#240608_0%,#110506_45%,#0A0A0A_100%)]'
                  }`}
                >
                  {isKeyArt ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="bg-editorial-grid pointer-events-none absolute inset-0 opacity-25"
                      />
                      <div
                        aria-hidden="true"
                        className="bg-halftone pointer-events-none absolute inset-0 opacity-[0.06]"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_54%,rgba(143,16,24,0.46),transparent_68%)] transition-opacity duration-500 group-hover:opacity-100"
                    />
                  )}

                  <CrestMark
                    className="pointer-events-none absolute left-1/2 top-1/2 h-[80%] w-[80%] -translate-x-1/2 -translate-y-1/2 opacity-[0.08]"
                    imgClassName="mix-blend-screen"
                  />

                  <img
                    src={item.image}
                    alt={`${item.title} — ${item.subtitle}`}
                    loading="lazy"
                    className={`relative z-10 select-none transition-transform duration-700 ease-out group-hover:scale-[1.05] ${
                      isKeyArt
                        ? 'h-full w-full object-contain p-4 sm:p-7'
                        : isRosterPortrait
                        ? 'h-full w-auto max-w-full object-contain object-bottom px-5 pt-6'
                        : 'h-full w-auto max-w-full object-contain p-5'
                    }`}
                  />

                  <span
                    aria-hidden="true"
                    className="chamfer-sm absolute left-4 top-4 z-20 bg-ink/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.22em] text-bone/75 backdrop-blur-sm"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <span
                    aria-hidden="true"
                    className="chamfer-sm absolute right-4 top-4 z-20 inline-flex h-8 w-8 items-center justify-center bg-bone/90 text-ink transition-all duration-300 group-hover:bg-crimson group-hover:text-bone"
                  >
                    <Expand className="h-3.5 w-3.5" />
                  </span>

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-ink via-ink/50 to-transparent"
                  />
                </div>

                <div className="relative z-20 flex flex-1 items-end justify-between gap-4 border-t border-bone/10 bg-coal px-5 py-4">
                  <div className="min-w-0">
                    <span className="block font-mono text-[8px] font-semibold uppercase tracking-[0.24em] text-ember">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-[1.35rem] uppercase leading-[1.02] tracking-[0.01em] text-bone sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 font-mono text-[9px] leading-relaxed text-bone/55">
                      {item.subtitle}
                    </p>
                  </div>
                  <span className="chamfer-sm inline-flex h-8 w-8 shrink-0 items-center justify-center bg-bone/10 text-bone/70 transition-colors duration-300 group-hover:bg-crimson group-hover:text-bone">
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </motion.div>

        <p className="mt-8 font-mono text-[9px] uppercase tracking-[0.26em] text-ink/45">
          {String(visibleItems.length).padStart(2, '0')} ARCHIVE ASSETS SHOWN
        </p>
      </div>

      {/* Full-screen lightbox viewer — portalled above fixed page chrome */}
      {createPortal(
        <AnimatePresence>
          {activeItem && activeIndex !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={`${activeItem.title} full-screen view`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setActiveIndex(null)}
              className="fixed inset-0 z-[70] flex flex-col bg-[#050506]/95 backdrop-blur-xl"
            >
              <div
                className="flex items-center justify-between gap-4 border-b border-bone/10 bg-ink/75 px-5 py-4 sm:px-8"
                onClick={(event) => event.stopPropagation()}
              >
                <div className="min-w-0">
                  <span className="font-mono text-[9px] uppercase tracking-[0.26em] text-ember">
                    {activeItem.category} //{' '}
                    {String(activeIndex + 1).padStart(2, '0')} OF{' '}
                    {String(visibleItems.length).padStart(2, '0')}
                  </span>
                  <h3 className="mt-1 truncate font-display text-2xl uppercase leading-none text-bone sm:text-3xl">
                    {activeItem.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="Close full-screen image viewer"
                  className="chamfer-sm inline-flex h-10 w-10 shrink-0 items-center justify-center bg-crimson text-bone transition-colors hover:bg-ember"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div
                className="relative flex flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(143,16,24,0.24),transparent_58%)] px-14 py-6 sm:px-24"
                onClick={(event) => event.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visibleItems.length) %
                        visibleItems.length
                    )
                  }
                  aria-label="Previous image"
                  className="chamfer-sm absolute left-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-bone/20 bg-ink/85 text-bone transition-colors hover:border-ember hover:bg-crimson sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>

                <motion.img
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.28 }}
                  src={activeItem.image}
                  alt={activeItem.title}
                  className="max-h-[72vh] max-w-full select-none object-contain drop-shadow-[0_24px_54px_rgba(143,16,24,0.38)]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((activeIndex + 1) % visibleItems.length)
                  }
                  aria-label="Next image"
                  className="chamfer-sm absolute right-3 z-20 inline-flex h-11 w-11 items-center justify-center border border-bone/20 bg-ink/85 text-bone transition-colors hover:border-ember hover:bg-crimson sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>

              <p className="border-t border-bone/10 px-5 py-4 text-center font-mono text-[9px] uppercase tracking-[0.24em] text-bone/55 sm:px-8">
                {activeItem.subtitle}
              </p>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </section>
  );
}
