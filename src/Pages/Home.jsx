import React from 'react'
import './HomeHero.css'
import EmberHusk from '../Components/originkit/ember-husk.tsx'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import projects from "../Data/projectsData";
import ProjectCard from "../Components/ProjectCard";
import Footer from '../Components/Footer';
import { FaHtml5,FaCss3Alt,FaJs,FaReact,FaNodeJs,FaGitAlt,FaGithub, FaBootstrap,} from "react-icons/fa";
import {SiExpress,SiMongodb,SiTailwindcss,SiFramer, SiPostman,} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const Home = () => {
  const roles = [
    "MERN Applications",
    "Modern Websites",
    "Full Stack Products",
    "Scalable Backends"
  ]
  const [currentRole, setCurrentRole] = useState(0);
  const index = 0;
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [roles.length]);
  return (
    <>
    <div>
      <Navbar />
      <section className="portfolio-hero" aria-label="Introduction">
        <div className="portfolio-hero-grid">
          <motion.div className="portfolio-hero-intro"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}>
            <h1>Hi I'm Lakhan Tekchandani</h1>
            <p className="portfolio-hero-build">I Build,</p>
            <div className="portfolio-hero-roles">
              <AnimatePresence mode="wait">
                <motion.p key={roles[currentRole]}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -40 }}
                  transition={{ duration: 0.5 }}>
                  {roles[currentRole]}
                </motion.p>
              </AnimatePresence>
            </div>
          </motion.div>
          <div className="portfolio-hero-stone" aria-hidden="true">
            <EmberHusk
              size={4.1}
              background={{ color: '#FFFFFF', glowColor: '#39FF14', glow: 0 }}
              structure={{ shards: 21, irregularity: 10, thickness: 9 }}
              rock={{ color: '#171512', weathering: 3.5, seam: 4.5 }}
              core={{ color: '#39FF14', hotColor: '#C7FF75', intensity: 6, flow: 5 }}
              crosses={{ count: 0, size: 0, thickness: 5 }}
              debris={{ count: 57, size: 4.7, spread: 3.2 }}
              beads={5}
              entrance={{ scatter: 6, tumble: 6, stagger: 4 }}
              quality="high"
              style={{ background: '#fff' }}
            />
          </div>
          <motion.div className="portfolio-hero-actions"
            initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}>
            <p>Building responsive and scalable web applications using React, Node.js, Express and MongoDB.</p>
            <div className="portfolio-hero-buttons">
              <Link to="/projects" className="button1">Explore Projects</Link>
              <Link to="/contact" className="button2">Contact Me</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <div className='section2'>
        <motion.h1 className='heading2'initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>Some Featured Work</motion.h1>
        <motion.p className='text2'initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>Things <i>I've Built</i></motion.p>
        <motion.p className='description2'initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>A collection of project where I solve real problems <br /> with clean code and thoughtful design. </motion.p>
        <motion.div className="projects-grid"
        initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>
          {projects.slice(0, 4).map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))}
        </motion.div>
        <motion.div className='projects' initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>
          <Link to="/projects" className='button3'>View All Projects →</Link>
        </motion.div>
      </div>
      <div className='section3'>
        <motion.h1 initial={{opactiy: 0, y: 50 }} whileInView={{opactiy: 1, y: 0 }} viewport={{once: true, amount: 0.2 }} transition={{duration: 0.5, delay: 0.15 }} className='tech'>Tech Stack</motion.h1>
        <motion.p className='des-3'initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: 0.15,
    }}>The tools and technologies I use to <br /> build amazing applications</motion.p>
        <div className='marquee-wrapper'>
          <motion.div className='marquee1' initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.15 }}>
            <div className='marquee-inner'>
              <div className='marquee-track'>
                <FaHtml5 style={{ color: "#E34F26" }} />
                <FaCss3Alt style={{ color: "#1572B6" }} />
                <FaJs style={{ color: "#F7DF1E" }} />
                <FaReact style={{ color: "#61DAFB" }} />
                <FaNodeJs style={{ color: "#339933" }} />
                <FaGitAlt style={{ color: "#F05032" }} />
                <FaGithub style={{ color: "white" }}/>
              </div>
              <div className='marquee-track'>
                <FaHtml5 style={{ color: "#E34F26" }} />
                <FaCss3Alt style={{ color: "#1572B6" }} />
                <FaJs style={{ color: "#F7DF1E" }} />
                <FaReact style={{ color: "#61DAFB" }} />
                <FaNodeJs style={{ color: "#339933" }} />
                <FaGitAlt style={{ color: "#F05032" }} />
                <FaGithub style={{ color: "white" }}/>
              </div>
            </div>
          </motion.div>
          <motion.div className='marquee2' initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.15 }}>
            <div className='marquee-inner2'>
              <div className='marquee-track2'>
                <SiExpress  style={{ color: "#61DAFB" }}/>
                <SiMongodb style={{ color: "#4DB33D" }}/>
                <SiTailwindcss style={{ color: "#38B2AC" }}/>
                <SiFramer style={{ color: "#00C49A" }}/>
                <SiPostman style={{ color: "#FF6B35" }}/>
                <FaBootstrap style={{ color: "#7952B3" }}/>
                <VscVscode style={{ color: "rgb(3, 187, 248)" }}/>
              </div>
              <div className='marquee-track2'>
                <SiExpress style={{ color: "#61DAFB" }}/>
                <SiMongodb style={{ color: "#4DB33D" }}/>
                <SiTailwindcss style={{ color: "#38B2AC" }}/>
                <SiFramer style={{ color: "#00C49A" }}/>
                <SiPostman style={{ color: "#FF6B35" }}/>
                <FaBootstrap style={{ color: "#7952B3" }}/>
                <VscVscode style={{ color: "rgb(3, 187, 248)" }}/>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      <motion.div initial={{opactiy: 0, y: 50 }} whileInView={{opactiy: 1, y: 0 }} viewport={{once: true, amount: 0.2 }} transition={{duration: 0.5, delay: 0.15 }} className='section4'>
                        <div className='inner-box'>
                          <h1 className='tagline'>Let's Turn Your Ideas Into Reality.</h1>
                        <p className='des-2'>Have an idea, a project or an opportunity? <br /> I'm always open to building meaningful digital experiences.</p>
                        <div className='button4'><Link className='inner-but' to="/contact" >Let's Talk →</Link></div>
                        </div>
      </motion.div>
      <Footer/>
    </div></>
    
  )
}

export default Home