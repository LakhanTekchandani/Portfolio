import React, { useEffect } from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import './RockScroll.css';

const titles = '.heading2,.text2,.tech,.tagline,.pro-head,.about-title,.about-section-title,.contact-title,.card-title,.resume-title,.resume-download-title,.foot-name';
const panels = '.about-profile-card,.about-stat-card,.about-timeline-item,.about-interest-card,.about-tech-card,.marquee1,.marquee2,.resume-preview-card,.resume-download-panel,.resume-stat-pill,.resume-feature-item,.contact-card,.inner-box,.foot-sec > div';
const clamp = n => Math.max(0, Math.min(1,n));
const smooth = n => n*n*(3-2*n);

export default function RockScroll() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  const { pathname } = useLocation();
  useEffect(() => {
    if (reduced) return;
    const nodes = Array.from(document.querySelectorAll(titles + ',' + panels)).map(el => {
      const heading = el.matches(titles);
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(x => x.matches(panels)) : [];
      const index = Math.max(0,siblings.indexOf(el));
      el.classList.add(heading ? 'basalt-title' : 'basalt-panel');
      return {el, heading, index};
    });
    let raf = 0;
    const nearby = new Set(nodes);
    const lookup = new Map(nodes.map(node => [node.el,node]));
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const node = lookup.get(entry.target);
        if (!node) return;
        if (entry.isIntersecting) nearby.add(node);
        else nearby.delete(node);
      });
      schedule();
    }, {rootMargin: "180px 0px 180px 0px"}) : null;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const narrow = window.innerWidth < 700;
      // Read all positions first, before writing any styles. Transforms are
      // on the independent translate/rotate properties, never on layout.
      if (document.hidden) return;
      const values = Array.from(nearby).map(({el,heading,index}) => {
        const rect = el.getBoundingClientRect();
        const current = parseFloat(el.style.getPropertyValue('--basalt-y')) || 0;
        const top = rect.top - current;
        const progress = smooth(clamp((vh * .96 - top) / (vh * .43)));
        const intro = window.scrollY < 12 && top < vh * .7;
        const p = intro ? 1 : progress;
        return {el,heading,index,p};
      });
      values.forEach(({el,heading,index,p}) => {
        const remaining = 1-p;
        el.style.setProperty('--basalt-p', p.toFixed(4));
        el.style.setProperty('--basalt-y', (remaining * (heading ? 15 : narrow ? 18 : 38 + (index%3)*9)).toFixed(2)+'px');
        el.style.setProperty('--basalt-x', (heading || narrow ? 0 : remaining * (index%2 ? 16 : -16)).toFixed(2)+'px');
        el.style.setProperty('--basalt-angle', (heading || narrow ? 0 : remaining * (index%2 ? 5 : -5)).toFixed(2)+'deg');
        el.style.setProperty('--basalt-edge', (remaining * .8).toFixed(3));
      });
    };
    const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };
    nodes.forEach(({el}) => observer?.observe(el));
    window.addEventListener('scroll',schedule,{passive:true});
    document.addEventListener('visibilitychange',schedule);
    window.addEventListener('resize',schedule);
    schedule();
    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      document.removeEventListener("visibilitychange",schedule);
      window.removeEventListener('scroll',schedule);
      window.removeEventListener('resize',schedule);
      nodes.forEach(({el}) => {
        el.classList.remove('basalt-title','basalt-panel');
        ['--basalt-p','--basalt-y','--basalt-x','--basalt-angle','--basalt-edge'].forEach(k=>el.style.removeProperty(k));
      });
    };
  },[pathname,reduced]);
  return reduced ? null : <motion.div aria-hidden="true" className="rock-scroll-progress" style={{ scaleX: scrollYProgress }} />;
}
