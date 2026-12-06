import { gsap, MOTION, ScrollTrigger, useGSAP } from './gsap';

/**
 * Shell motion, mounted once after first paint and re-run per route: the header gains
 * its paper and rule after the first 80px of scroll. Pages switch without any
 * transition. Reduced motion: never mounted (the bar is always on).
 */
export default function ShellMotion({ path }: { path: string }) {
  useGSAP(
    () => {
      const header = document.querySelector<HTMLElement>('.app-header');
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        if (header)
          ScrollTrigger.create({
            start: 0,
            end: () => ScrollTrigger.maxScroll(window),
            onUpdate: (self) => header.classList.toggle('is-condensed', self.scroll() > 80),
          });
      });
      return () => {
        mm.revert();
        header?.classList.remove('is-condensed');
      };
    },
    { dependencies: [path], revertOnUpdate: true },
  );
  return null;
}
