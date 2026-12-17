// The opening: three photos of the same valley, taken through one evening, cross-fade with the scroll.
import { gsap, reduced } from './lib/motion.js';

export function initDusk() {
  const root = document.querySelector('[data-dusk]');
  const frames = root.querySelectorAll('[data-sky] img');
  if (reduced) return;

  const tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: root, start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  tl.fromTo('[data-sky]', { scale: 1.16 }, { scale: 1, duration: 1 }, 0)
    .to(frames[1], { opacity: 1, duration: 0.3 }, 0.08)
    .to(frames[2], { opacity: 1, duration: 0.34 }, 0.46)
    .to('[data-title] span:first-child', { xPercent: -34, duration: 0.45 }, 0.02)
    .to('[data-title] span:last-child', { xPercent: 34, duration: 0.45 }, 0.02)
    .to('[data-title]', { opacity: 0, duration: 0.2 }, 0.22)
    .to('[data-foot]', { opacity: 0, y: -40, duration: 0.14, onUpdate() { document.querySelector('[data-foot]').inert = this.progress() > 0.6; } }, 0.04)
    .fromTo('[data-words]', { opacity: 0, y: 90 }, { opacity: 1, y: 0, duration: 0.24, ease: 'power2.out' }, 0.48)
    .to('[data-words]', { opacity: 1, duration: 0.28 }, 0.72);

  gsap.from('[data-title] span', { yPercent: 105, duration: 1.6, ease: 'expo.out', stagger: 0.12, delay: 0.2 });
}
