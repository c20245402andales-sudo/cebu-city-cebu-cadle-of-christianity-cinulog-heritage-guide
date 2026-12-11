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
      .from('.hero-bg', { scale: 1.08, opacity: 0.35, duration: 1.35 })
      .from('.hero-kicker', { y: 18, opacity: 0, duration: 0.6 }, '-=0.8')
      .from('.hero-title', { y: 35, opacity: 0, duration: 0.9 }, '-=0.45')
      .from('.hero-description', { y: 24, opacity: 0, duration: 0.7 }, '-=0.5')
      .from('.hero-actions', { y: 18, opacity: 0, duration: 0.6 }, '-=0.45');
  }

  const pageHeader = document.querySelector('.page-header-content');
  if (pageHeader) {
    gsap.from('.page-header-bg', { scale: 1.045, opacity: 0.45, duration: 1.1, ease: 'power2.out' });
    gsap.from(pageHeader, { y: 24, opacity: 0, duration: 0.85, ease: 'power3.out', delay: 0.12 });
  }

  const mm = gsap.matchMedia();
  mm.add('(min-width: 768px)', () => {
    document.querySelectorAll('.reveal').forEach((element, index) => {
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
  mm.add('(max-width: 767px)', () => {
    document.querySelectorAll('.reveal').forEach((element) => {
      gsap.from(element, {
        opacity: 0,
        duration: 0.4,
        ease: 'power2.out',
        scrollTrigger: { trigger: element, start: 'top 92%', once: true },
      });
    });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAnimations, { once: true });
} else {
  initAnimations();
}
