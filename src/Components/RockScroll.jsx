import React from 'react';
import { motion, useScroll, useReducedMotion } from 'framer-motion';
import './RockScroll.css';

export default function RockScroll() {
  const { scrollYProgress } = useScroll();
  const reduced = useReducedMotion();
  return reduced ? null : <motion.div aria-hidden="true" className="rock-scroll-progress" style={{ scaleX: scrollYProgress }} />;
}
