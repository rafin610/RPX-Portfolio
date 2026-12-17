import { useEffect, type RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Registers GPU-composited GSAP ScrollTrigger depth parallax across tagged layers
 * inside a section container. Automatically respects reduced-motion preferences
 * and cleans up all triggers via gsap.matchMedia() + gsap.context().
 */
export function useGsapScrollChoreography(
  scopeRef: RefObject<HTMLElement | null>
) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return;

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        const parallaxNodes = gsap.utils.toArray<HTMLElement>('[data-gsap-y]');
        for (const el of parallaxNodes) {
          const shift = Number(el.dataset.gsapY ?? '40');
          gsap.fromTo(
            el,
            { y: -shift * 0.35 },
            {
              y: shift,
              ease: 'none',
              scrollTrigger: {
                trigger: scope,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.65,
              },
            }
          );
        }

        const scaleNodes = gsap.utils.toArray<HTMLElement>('[data-gsap-scale]');
        for (const el of scaleNodes) {
          const targetScale = Number(el.dataset.gsapScale ?? '1.05');
          gsap.fromTo(
            el,
            { scale: 1 },
            {
              scale: targetScale,
              ease: 'none',
              scrollTrigger: {
                trigger: scope,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }
      }, scope);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [scopeRef]);
}
