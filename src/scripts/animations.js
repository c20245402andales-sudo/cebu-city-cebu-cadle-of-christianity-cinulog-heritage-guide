import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let mediaQueryContext;

function initAnimations() {
  mediaQueryContext?.revert();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  const revealElements = gsap.utils.toArray('.reveal');
  if (revealElements.length > 0) gsap.set(revealElements, { clearProps: 'all' });

  if (reduceMotion) return;

  const progress = document.querySelector('.scroll-progress');
  if (progress) {
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.15 },
    });
  }

  const hero = document.querySelector('.hero-home');
  if (hero) {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    const heroBackground = hero.querySelector('.hero-bg');
    const heroKicker = hero.querySelector('.hero-kicker');
    const heroTitle = hero.querySelector('.hero-title');
    const heroDescription = hero.querySelector('.hero-description');
    const heroActions = hero.querySelector('.hero-actions');

    if (heroBackground) timeline.from(heroBackground, { scale: 1.08, opacity: 0.35, duration: 1.35 });
    if (heroKicker) timeline.from(heroKicker, { y: 18, opacity: 0, duration: 0.6 }, '-=0.8');
    if (heroTitle) timeline.from(heroTitle, { y: 35, opacity: 0, duration: 0.9 }, '-=0.45');
    if (heroDescription) timeline.from(heroDescription, { y: 24, opacity: 0, duration: 0.7 }, '-=0.5');
    if (heroActions) timeline.from(heroActions, { y: 18, opacity: 0, duration: 0.6 }, '-=0.45');
  }

  const pageHeader = document.querySelector('.page-header-content');
  if (pageHeader) {
    gsap.from(pageHeader, { y: 24, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.12 });
  }
  const pageHeaderBackground = document.querySelector('.page-header-bg');
  if (pageHeaderBackground) {
    gsap.from(pageHeaderBackground, { scale: 1.045, opacity: 0.45, duration: 1.1, ease: 'power2.out' });
  }

  if (revealElements.length > 0) {
    mediaQueryContext = gsap.matchMedia();
    mediaQueryContext.add('(min-width: 768px)', () => {
      revealElements.forEach((element, index) => {
        gsap.from(element, {
          y: 30,
          opacity: 0,
          duration: 0.72,
          delay: Math.min(index % 3, 2) * 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        });
      });
    });
    mediaQueryContext.add('(max-width: 767px)', () => {
      revealElements.forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          duration: 0.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: element, start: 'top 92%', once: true },
        });
      });
    });
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimations, { once: true });
} else {
  initAnimations();
}

window.addEventListener('pagehide', () => {
  mediaQueryContext?.revert();
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
}, { once: true });
