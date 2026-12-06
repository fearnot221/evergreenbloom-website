import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(useGSAP, ScrollTrigger);
gsap.defaults({ ease: 'power3.out', duration: 1 });

export { gsap, ScrollTrigger, useGSAP };

/** Any screen with motion allowed. */
export const MOTION = '(prefers-reduced-motion: no-preference)';

/** 印章 (ui.fearnot.tw 03): seals pressed onto the page one by one as they arrive. */
export function stamp(seals: Element[], trigger: Element) {
  return gsap.from(seals, {
    scale: 1.45,
    rotation: (i) => (i % 2 ? 8 : -8),
    autoAlpha: 0,
    duration: 0.4,
    ease: 'power4.in',
    stagger: 0.28,
    scrollTrigger: { trigger, start: 'top 80%', once: true },
  });
}
