import React from 'react'
import './HomeHero.css'
import EmberHusk from '../Components/originkit/ember-husk.tsx'
import StoneJourney, { JourneyChapter, JourneyBridge } from '../Components/StoneJourney'
import Navbar from '../Components/Navbar'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import projects from "../Data/projectsData";
import ProjectCard from "../Components/ProjectCard";
import Footer from '../Components/Footer';
import { TechExplorer, ProjectInvitation } from '../Components/HomeInteractive';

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
    <div className="home-stone-story">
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
          <StoneJourney>
            <EmberHusk
              size={4.1}
              scrollFracture={true}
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
          </StoneJourney>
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
      <JourneyBridge from="hero" to="right" />
      <JourneyChapter side="right" name="projects">
      <div className='section2'>
        <motion.h1 className='heading2'initial={false}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>Some Featured Work</motion.h1>
        <motion.p className='text2'initial={false}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>Things <i>I've Built</i></motion.p>
        <motion.p className='description2'initial={false}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>A collection of project where I solve real problems <br /> with clean code and thoughtful design. </motion.p>
        <motion.div className="projects-grid"
        initial={false}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>
          {projects.slice(0, 4).map((project, index) => (
            <ProjectCard
              key={project.id}
              index={index}
              calmMotion
              project={project}
            />
          ))}
        </motion.div>
        <motion.div className='projects' initial={false}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{
      duration: 0.5,
      delay: index * 0.15,
    }}>
          <Link to="/projects" className='button3'>View All Projects →</Link>
        </motion.div>
      </div>
      </JourneyChapter>
      <JourneyBridge from="right" to="left" />
      <JourneyChapter side="left" name="tech"><TechExplorer /></JourneyChapter>
      <JourneyBridge from="left" to="right" />
      <JourneyChapter side="right" name="contact"><ProjectInvitation /></JourneyChapter>
      <Footer/>
    </div></>
    
  )
}

export default Home