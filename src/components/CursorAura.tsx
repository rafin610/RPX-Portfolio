import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Desktop-only crimson targeting reticle.
 * Reacts to interactive surfaces without triggering React re-renders on pointermove.
 */
export function CursorAura() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const smoothX = useSpring(mouseX, { stiffness: 380, damping: 32, mass: 0.5 });
  const smoothY = useSpring(mouseY, { stiffness: 380, damping: 32, mass: 0.5 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const media = window.matchMedia('(pointer: fine)');
    if (!media.matches) return;
    setEnabled(true);

    const handleMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      const target = event.target as HTMLElement | null;
      const isInteractive = Boolean(
        target?.closest('a, button, [data-interactive="true"]')
      );
      setActive((prev) => (prev !== isInteractive ? isInteractive : prev));
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[75] hidden lg:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
    >
      <motion.div
        animate={{
          width: active ? 42 : 26,
          height: active ? 42 : 26,
          borderColor: active
            ? 'rgba(194, 27, 36, 0.95)'
            : 'rgba(143, 16, 24, 0.65)',
          backgroundColor: active
            ? 'rgba(143, 16, 24, 0.2)'
            : 'rgba(143, 16, 24, 0)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="flex items-center justify-center rounded-full border"
      >
        <span className="block h-1 w-1 rounded-full bg-ember" />
      </motion.div>
    </motion.div>
  );
}
