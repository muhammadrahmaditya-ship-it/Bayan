import { useCallback, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { AppPage } from '../types/bayanset';

export function useLenisScroll(currentPage: AppPage) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      syncTouch: false,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
      respectReducedMotion: true,
      prevent: (node) =>
        Boolean(
          node.closest(
            '[data-lenis-prevent], [role="dialog"], textarea, select',
          ),
        ),
    });

    lenisRef.current = lenis;

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on('scroll', handleScroll);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.off('scroll', handleScroll);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;

    const frameId = window.requestAnimationFrame(() => {
      lenis.resize();
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [currentPage]);

  const scrollToTop = useCallback((immediate = false) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, { immediate });
      return;
    }
    window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
  }, []);

  return { lenisRef, scrollToTop };
}
