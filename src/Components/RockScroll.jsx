import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const headings = '.heading2,.text2,.tech,.tagline,.pro-head,.about-section-title,.about-title,.contact-title,.resume-title,.resume-download-title';
const cards = '.project-card,.about-interest-card,.about-tech-card,.about-stat-card,.about-timeline-content,.about-profile-card,.contact-card,.resume-preview-card,.resume-download-panel,.resume-stat-pill,.resume-feature-item';
const targets = headings + ',' + cards + ',.marquee-wrapper,.foot-sec';

export default function RockScroll() {
  const { pathname } = useLocation();
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;
    const observed = new Set();
    const observer = new IntersectionObserver(entries => {
      entries.forEach(({target, isIntersecting}) => {
        if (!isIntersecting) return;
        target.classList.add('rock-revealed');
        observer.unobserve(target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -20px 0px' });
    const add = () => {
      document.querySelectorAll(targets).forEach(el => {
        if (observed.has(el)) return;
        observed.add(el);
        // Above-fold content stays immediately readable. Below-fold content gets a
        // single angular reveal; no scroll hijacking or WebGL contexts.
        if (el.getBoundingClientRect().top < window.innerHeight * .88) return;
        el.classList.add('rock-reveal', el.matches(headings) ? 'rock-heading' : 'rock-panel');
        const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(x => x.matches(cards)) : [];
        el.style.setProperty('--rock-delay', Math.min(Math.max(0, siblings.indexOf(el)) % 4, 3) * 75 + 'ms');
        observer.observe(el);
      });
    };
    const raf = requestAnimationFrame(add);
    const mutations = new MutationObserver(add);
    mutations.observe(document.getElementById('root'), { childList: true, subtree: true });
    const showAll = () => {
      if (reduced.matches) observed.forEach(el => el.classList.add('rock-revealed'));
    };
    reduced.addEventListener('change', showAll);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      mutations.disconnect();
      reduced.removeEventListener('change', showAll);
      observed.forEach(el => {
        el.classList.remove('rock-reveal', 'rock-heading', 'rock-panel', 'rock-revealed');
        el.style.removeProperty('--rock-delay');
      });
    };
  }, [pathname]);
  return null;
}
