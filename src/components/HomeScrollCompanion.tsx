import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { SketchfabPcBackdrop } from './SketchfabPcBackdrop';

export const HomeScrollCompanion: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    setMounted(true);

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);
    const onMotionChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', onMotionChange);

    return () => {
      mediaQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  useEffect(() => {
    if (!mounted) return;

    let rafId = 0;
    let smoothProgress = 0;
    let lastTime = performance.now();

    const getScrollProgress = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      return Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    smoothProgress = getScrollProgress();
    scrollProgressRef.current = smoothProgress;

    const tick = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const targetProgress = getScrollProgress();
      const progressDiff = targetProgress - smoothProgress;

      if (Math.abs(progressDiff) < 0.00025) {
        smoothProgress = targetProgress;
      } else {
        smoothProgress += progressDiff * Math.min(1, dt * 18);
      }

      scrollProgressRef.current = smoothProgress;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [mounted]);

  if (!mounted) return null;

  return createPortal(
    <SketchfabPcBackdrop
      progressRef={scrollProgressRef}
      reducedMotion={reducedMotion}
    />,
    document.body
  );
};
