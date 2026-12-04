import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

const ProjectCard = ({ project, index = 0 }) => {
  const anchor = useRef(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: anchor, offset: ["start end", "start 0.38"] });
  const sign = index % 2 === 0 ? -1 : 1;
  const rotateX = useTransform(scrollYProgress, [0, 1], [34, 0]);
  const rotateY = useTransform(scrollYProgress, [0, 1], [sign * 21, 0]);
  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const x = useTransform(scrollYProgress, [0, 1], [sign * 26, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);
  return (
    <div ref={anchor} className="perspective-card-anchor">
    <motion.div className="project-card" style={reduced ? {} : {rotateX, rotateY, y, x, scale, transformOrigin: "50% 85%"}}>

      <img
        src={project.image}
        alt={project.title}
        className="project-image"
        loading="lazy"
        decoding="async"
      />

      <div className="project-content">

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="project-buttons">

          <a
            href={project.liveLink}
            target="_blank"
            rel="noreferrer"
          >
            Live Demo
          </a>

          <a
            href={project.githubLink}
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

        </div>

      </div>

    </motion.div>
    </div>
  );
};

export default ProjectCard; 