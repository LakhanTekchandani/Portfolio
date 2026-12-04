import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import './RockScroll.css';

const targets = '.heading2,.text2,.tech,.tagline,.pro-head,.about-section-title,.about-title,.contact-title,.resume-title,.project-card,.about-interest-card,.about-tech-card,.contact-card,.resume-preview-card,.resume-download-panel';
const facets = [
  '0,20 38,0 60,36 20,65', '38,0 86,12 100,48 60,36',
  '20,65 60,36 72,83 34,100', '60,36 100,48 84,96 72,83'
];

export default function RockScroll() {
  const { pathname } = useLocation();
  const root = useRef(null);
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const layer = root.current;
    const nodes = Array.from(document.querySelectorAll(targets));
    let frame = 0;
    let last = window.scrollY;
    let scrollDirection = 1;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y !== last) scrollDirection = y > last ? 1 : -1;
      last = y;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const progress = Math.max(0, Math.min(1, y / Math.max(1, doc.scrollHeight - vh)));
      layer.style.setProperty('--rock-progress', progress);
      layer.style.setProperty('--rock-travel', y + 'px');
      layer.dataset.active = String(y > 20 && !reduce.matches);
      for (const el of nodes) {
        const rect = el.getBoundingClientRect();
        const t = Math.max(0, Math.min(1, (vh * .94 - rect.top) / (vh * .42)));
        const strength = (1 - t);
        const isCard = el.matches('.project-card,.about-interest-card,.about-tech-card,.contact-card,.resume-preview-card,.resume-download-panel');
        const offset = isCard ? 52 : 24;
        // Individual translate property does not overwrite Framer Motion transforms.
        // Never hide, mask, or set opacity on actual content.
        el.style.setProperty('--rock-offset', reduce.matches || y < 20 ? '0px' : (strength * offset * scrollDirection).toFixed(2) + 'px');
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    nodes.forEach(el => el.classList.add('rock-scroll-target'));
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    reduce.addEventListener('change', schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      reduce.removeEventListener('change', schedule);
      nodes.forEach(el => { el.classList.remove('rock-scroll-target'); el.style.removeProperty('--rock-offset'); });
    };
  }, [pathname]);
  return (
    <div ref={root} className="rock-scroll-decoration" aria-hidden="true">
      <div className="rock-scroll-progress" />
      {[0,1,2,3,4,5].map(i => (
        <svg key={i} className={'rock-scroll-shard shard-' + i} viewBox="0 0 100 100">
          {facets.map((p,j) => <polygon key={j} points={p} fill={['#121612','#353b35','#080a08','#555d55'][j]} />)}
          <path d="M38 0 L60 36 L20 65 M60 36 L72 83 L84 96" fill="none" stroke="#3FFF00" strokeWidth="2.6" />
        </svg>
      ))}
    </div>
  );
}
