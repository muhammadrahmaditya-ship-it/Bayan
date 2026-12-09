import { useEffect, type DependencyList, type RefObject } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Attaches subtle, high-performance GSAP mount and ScrollTrigger reveal
 * animations scoped to `containerRef` using `gsap.context()` for clean React teardown.
 *
 * - Honors `prefers-reduced-motion: reduce` (renders immediately without tweens).
 * - Uses compositor-only `y` + `opacity` with `clearProps: 'transform,opacity'`
 *   so Neo-Brutalist CSS hover/active offsets remain intact after settling.
 */
export function useGsapPageAnimations(
  containerRef: RefObject<HTMLElement | null>,
  deps: DependencyList = [],
) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const mountTargets = gsap.utils.toArray<HTMLElement>('[data-gsap-mount]');
      if (mountTargets.length > 0) {
        gsap.from(mountTargets, {
          y: 10,
          opacity: 0,
          duration: 0.28,
          stagger: 0.045,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
        });
      }

      const groups = gsap.utils.toArray<HTMLElement>('[data-gsap-group]');
      groups.forEach((group) => {
        const items = gsap.utils.toArray<HTMLElement>(
          group.querySelectorAll('[data-gsap-item]'),
        );
        const targets = items.length > 0 ? items : [group];
        gsap.from(targets, {
          y: 12,
          opacity: 0,
          duration: 0.28,
          stagger: items.length > 1 ? 0.045 : 0,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: group,
            start: 'top 94%',
            once: true,
          },
        });
      });

      const cards = gsap.utils.toArray<HTMLElement>('[data-gsap-card]');
      cards.forEach((card) => {
        gsap.from(card, {
          y: 10,
          opacity: 0,
          duration: 0.26,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: card,
            start: 'top 94%',
            once: true,
          },
        });
      });
    }, root);

    return () => {
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
