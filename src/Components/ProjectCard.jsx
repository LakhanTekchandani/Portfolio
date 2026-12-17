import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { FaGithub, FaPlay, FaExternalLinkAlt, FaCode, FaUsers, FaChartLine, FaHandHoldingHeart, FaCar, FaCoffee, FaShoppingBag, FaPaintBrush, FaGlobe } from "react-icons/fa";
import "./ProjectCard.css";

const details = {
  1: ["Employee Management System","Full-Stack App",FaUsers,["JWT","CRUD","Authentication","Dashboard"]],
  2: ["Responsive design competition","UI/UX",FaCode,["Responsive UI","Visual Design"]],
  3: ["Cricket performance platform","Sports Platform",FaChartLine,["Fitness","Nutrition","Recovery"]],
  4: ["Decentralized fundraising","Blockchain",FaHandHoldingHeart,["Blockchain","Crowdfunding"]],
  5: ["Rural women empowerment","Social Impact",FaUsers,["Mentorship","Learning"]],
  6: ["Creative agency landing page","Landing Page",FaPaintBrush,["Motion","Creative UI"]],
  7: ["Luxury automotive experience","Landing Page",FaCar,["Automotive","Visual Design"]],
  8: ["Coffee brand experience","Brand Website",FaCoffee,["Responsive UI","Branding"]],
  9: ["Fashion e-commerce landing page","E-commerce",FaShoppingBag,["Fashion","Product UI"]],
  10: ["Creative branding agency","Brand Website",FaGlobe,["Branding","Visual Design"]]
};

export default function ProjectCard({project,index=0,calmMotion=false}) {
  const anchor=useRef(null);
  const reduced=useReducedMotion();
  const {scrollYProgress}=useScroll({target:anchor,offset:["start end","start 0.38"]});
  const sign=index%2===0?-1:1;
  const rotateX=useTransform(scrollYProgress,[0,1],[34,0]);
  const rotateY=useTransform(scrollYProgress,[0,1],[sign*21,0]);
  const y=useTransform(scrollYProgress,[0,1],[100,0]);
  const x=useTransform(scrollYProgress,[0,1],[sign*26,0]);
  const scale=useTransform(scrollYProgress,[0,1],[.88,1]);
  const [subtitle,category,Icon,tags]=details[project.id]||["Web project","Project",FaCode,[]];
  const move=e=>{
    if(reduced||e.pointerType==="touch")return;
    const rect=e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--pc-x",((e.clientX-rect.left)/rect.width*100)+"%");
    e.currentTarget.style.setProperty("--pc-y",((e.clientY-rect.top)/rect.height*100)+"%");
  };
  return <div ref={anchor} className="perspective-card-anchor">
    <motion.article className="project-card showcase-card" onPointerMove={move} style={reduced||calmMotion?{}:{rotateX,rotateY,y,x,scale,transformOrigin:"50% 85%"}}>
      <div className="showcase-preview">
        <div className="showcase-ribbon" aria-hidden="true"/>
        <img src={project.image} alt={project.title+" project preview"} className="project-image" loading="lazy" decoding="async"/>
        <a className="showcase-launch" href={project.liveLink} target="_blank" rel="noopener noreferrer" aria-label={"Open "+project.title+" live demo"}><FaExternalLinkAlt aria-hidden="true"/></a>
      </div>
      <div className="project-content showcase-content">
        <div className="showcase-heading">
          <span className="showcase-icon"><Icon aria-hidden="true"/></span>
          <div className="showcase-name"><h3>{project.title}</h3><span>{subtitle}</span></div>
          <span className="showcase-category"><i/>{category}</span>
        </div>
        <p>{project.description}</p>
        <div className="showcase-tags" aria-label="Project features">{tags.map(tag=><span key={tag}><FaCode aria-hidden="true"/>{tag}</span>)}</div>
        <div className="project-buttons showcase-actions">
          <a href={project.liveLink} target="_blank" rel="noopener noreferrer"><FaPlay aria-hidden="true"/> Live Demo</a>
          <a href={project.githubLink} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true"/> GitHub</a>
        </div>
      </div>
    </motion.article>
  </div>;
}
