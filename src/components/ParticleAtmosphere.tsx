import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  isCrimson: boolean;
  phase: number;
}

interface ParticleAtmosphereProps {
  density?: number;
  className?: string;
}

/**
 * Lightweight atmospheric canvas rendering slow-rising crimson embers and charcoal dust motes.
 * Automatically pauses when tab is hidden or reduced motion is preferred.
 */
export function ParticleAtmosphere({
  density = 36,
  className = '',
}: ParticleAtmosphereProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId = 0;
    let width = 0;
    let height = 0;
    let particles: Particle[] = [];

    const createParticle = (spawnAnywhere = false): Particle => {
      const isMobile = width < 768;
      return {
        x: Math.random() * width,
        y: spawnAnywhere ? Math.random() * height : height + Math.random() * 40,
        vx: (Math.random() - 0.5) * 0.28,
        vy: -(0.18 + Math.random() * 0.45),
        radius: isMobile ? 0.8 + Math.random() * 1.4 : 0.9 + Math.random() * 1.8,
        alpha: 0.16 + Math.random() * 0.45,
        isCrimson: Math.random() > 0.3,
        phase: Math.random() * Math.PI * 2,
      };
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = width < 640 ? Math.min(density, 20) : density;
      particles = Array.from({ length: targetCount }, () => createParticle(true));
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });

    let time = 0;
    const tick = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(tick);
        return;
      }

      time += 0.014;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(time + p.phase) * 0.12;
        p.y += p.vy;

        if (p.y < -12 || p.x < -12 || p.x > width + 12) {
          particles[i] = createParticle(false);
          continue;
        }

        const flicker = 0.72 + 0.28 * Math.sin(time * 2.2 + p.phase);
        const alpha = p.alpha * flicker;

        if (p.isCrimson) {
          ctx.fillStyle = `rgba(226, 59, 66, ${alpha.toFixed(3)})`;
          ctx.shadowColor = 'rgba(143, 16, 24, 0.6)';
          ctx.shadowBlur = p.radius * 4;
        } else {
          ctx.fillStyle = `rgba(242, 240, 237, ${(alpha * 0.5).toFixed(3)})`;
          ctx.shadowBlur = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', resize);
    };
  }, [density, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}
