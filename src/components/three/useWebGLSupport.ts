import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Detects whether WebGL rendering is available and motion is allowed.
 * Prevents runtime crashes on headless or GPU-restricted browsers.
 */
export function useWebGLSupport(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const [supported, setSupported] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setSupported(false);
      return;
    }
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl');
      setSupported(Boolean(gl));
    } catch {
      setSupported(false);
    }
  }, [prefersReducedMotion]);

  return supported;
}
