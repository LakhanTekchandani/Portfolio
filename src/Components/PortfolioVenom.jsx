import React, { useEffect, useRef, useState } from 'react';
import VenomButton from './originkit/venom-button.tsx';
import './PortfolioVenom.css';

const selector = [
  'button:not([disabled]):not([aria-pressed]):not(.tech-tile):not(.ai-interest)', '.button1', '.button2', '.button3', '.inner-but',
  '.project-buttons a', '.resume-download-btn', '.liquid-glass-cta',
  '.liquid-nav-link', '.liquid-nav-mobile-link', '.social-circle-link',
  '.git-icon', '.linked-icon', '.mail-icon'
].join(',');

export default function PortfolioVenom() {
  const [target, setTarget] = useState(null);
  const active = useRef(null);
  const layer = useRef(null);
  const point = useRef(null);
  const timeout = useRef(null);
  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const clear = () => {
      clearTimeout(timeout.current);
      timeout.current = null;
      active.current = null;
      setTarget(null);
    };
    const move = (e) => {
      if (!media.matches || reduced.matches || document.hidden || e.pointerType === 'touch') { if (active.current) clear(); return; }
      point.current = { x: e.clientX, y: e.clientY };
      const el = e.target instanceof Element ? e.target.closest(selector) : null;
      // Selectable cards are panels, not CTA buttons. Never mount the liquid
      // decoration on them, and remove any lingering CTA layer immediately.
      if (e.target instanceof Element && e.target.closest('.ai-stats,.ai-journey-list,.ai-interest-grid,.ai-skills-grid,.ai-filters,.tech-tile-grid,.tech-filters,.career-stats,.career-topics,.invitation-options,.career-zoom')) {
        if (active.current) clear();
        return;
      }
      if (el && !el.matches(':disabled') && !el.closest('[aria-hidden="true"]')) {
        clearTimeout(timeout.current);
        timeout.current = null;
        if (active.current !== el) {
          const rect = el.getBoundingClientRect();
          if (!rect.width || !rect.height) return;
          active.current = el;
          setTarget({ el, nav: Boolean(el.closest('.liquid-nav')), width: rect.width, height: rect.height, x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
        }
      } else if (active.current) {
        const rect = active.current.getBoundingClientRect();
        const dx = Math.max(rect.left - e.clientX, 0, e.clientX - rect.right);
        const dy = Math.max(rect.top - e.clientY, 0, e.clientY - rect.bottom);
        if (Math.hypot(dx, dy) > 100 && !timeout.current) {
          timeout.current = setTimeout(() => { timeout.current = null; clear(); }, 350);
        } else if (Math.hypot(dx, dy) <= 100) {
          clearTimeout(timeout.current);
          timeout.current = null;
        }
      }
      const stage = layer.current?.firstElementChild;
      if (stage) stage.dispatchEvent(new PointerEvent('pointermove', { bubbles: false, clientX: e.clientX, clientY: e.clientY, pointerType: 'mouse' }));
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.addEventListener('pointerleave', clear);
    window.addEventListener('scroll', clear, true);
    window.addEventListener('resize', clear);
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', clear);
    media.addEventListener('change', clear);
    reduced.addEventListener('change', clear);
    return () => {
      clearTimeout(timeout.current);
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerleave', clear);
      window.removeEventListener('scroll', clear, true);
      window.removeEventListener('resize', clear);
      window.removeEventListener('blur', clear);
      document.removeEventListener('visibilitychange', clear);
      media.removeEventListener('change', clear);
      reduced.removeEventListener('change', clear);
    };
  }, []);
  useEffect(() => {
    if (!target || !layer.current || !point.current) return;
    const stage = layer.current.firstElementChild;
    stage?.dispatchEvent(new PointerEvent('pointermove', { clientX: point.current.x, clientY: point.current.y, pointerType: 'mouse' }));
  }, [target]);
  if (!target) return null;
  const width = Math.ceil(target.width + 240), height = Math.ceil(target.height + 240);
  return (
    <div ref={layer} className={target.nav ? "portfolio-venom-layer venom-nav-layer" : "portfolio-venom-layer"} aria-hidden="true" inert
      style={{ left: target.x - width / 2, top: target.y - height / 2, width, height }}>
      <VenomButton label="" size={Math.max(24, Math.round(target.height))} background="transparent"
        gooColor={target.nav ? '#3FFF00' : '#101804'} cursor="native" autoplay={false} strands={4} reach={75}
        advanced={{ sense: 105, release: 115, shine: target.nav ? '#E5FFD9' : '#3FFF00', shadow: 0, gloveScale: 100, spikes: 65, strandWidth: target.nav ? 150 : 110 }}
        font={{ width: target.width, padding: 0, minWidth: 0, maxWidth: 'none' }}
        style={{ minWidth: 0, minHeight: 0, width: '100%', height: '100%', overflow: 'visible', pointerEvents: 'none' }} />
    </div>
  );
}
