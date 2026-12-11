import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function initAnimations() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  gsap.set('.reveal', { clearProps: 'all' });

  if (reduceMotion) return;

  const progress = document.querySelector('.scroll-progress');
  if (progress) {
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.15 },
    });
  }

  if (document.querySelector('.hero-home')) {
    const timeline = gsap.timeline({ defaults: { ease: 'power3.out' } });
    timeline
      .from('.hero-bg', { scale: 1.08, opacity: 0.35, duration: 1.4 })
      .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.6 }, '-=0.8')
      .from('.hero-title', { y: 35, opacity: 0, duration: 0.9 }, '-=0.45')
      .from('.hero-description', { y: 24, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-actions', { y: 18, opacity: 0, duration: 0.6 }, '-=0.45');
  }

  gsap.matchMedia().add('(min-width: 768px)', () => {
    const pageHeader = document.querySelector('.page-header-content');
    if (pageHeader) {
      gsap.from('.page-header-bg', { scale: 1.05, opacity: 0.5, duration: 1.2, ease: 'power2.out' });
      gsap.from(pageHeader, { y: 28, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.15 });
    }
  });

  document.querySelectorAll('.reveal').forEach((element) => {
    gsap.from(element, {
      y: 28,
      opacity: 0,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: { trigger: element, start: 'top 88%', once: true },
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimations, { once: true });
} else {
  initAnimations();
}
