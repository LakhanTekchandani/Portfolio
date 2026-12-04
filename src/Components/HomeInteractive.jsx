import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaBootstrap } from 'react-icons/fa';
import { SiExpress, SiMongodb, SiTailwindcss, SiFramer, SiPostman } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';
import './HomeInteractive.css';

const tools = [
  ['React', FaReact, '#087ea4', 'Frontend', 'Component-driven interfaces and interactive experiences.'],
  ['JavaScript', FaJs, '#b28a00', 'Frontend', 'Application logic, browser interactions and asynchronous workflows.'],
  ['HTML5', FaHtml5, '#e34f26', 'Frontend', 'Semantic foundations for accessible web pages.'],
  ['CSS3', FaCss3Alt, '#1572b6', 'Frontend', 'Responsive layouts, visual styling and transitions.'],
  ['Tailwind CSS', SiTailwindcss, '#0891b2', 'Frontend', 'Utility-first styling for consistent responsive interfaces.'],
  ['Framer Motion', SiFramer, '#00896f', 'Frontend', 'Interactive motion and scroll-driven transitions.'],
  ['Bootstrap', FaBootstrap, '#7952b3', 'Frontend', 'Responsive components and rapid interface development.'],
  ['Node.js', FaNodeJs, '#339933', 'Backend', 'Server-side JavaScript and application services.'],
  ['Express', SiExpress, '#222222', 'Backend', 'REST APIs, routing and server middleware.'],
  ['MongoDB', SiMongodb, '#399341', 'Backend', 'Document-based data storage for MERN applications.'],
  ['Git', FaGitAlt, '#f05032', 'Tools', 'Version control and collaborative development.'],
  ['GitHub', FaGithub, '#111111', 'Tools', 'Repository hosting and collaboration.'],
  ['Postman', SiPostman, '#ff6b35', 'Tools', 'API exploration and request testing.'],
  ['VS Code', VscVscode, '#007acc', 'Tools', 'Editing, debugging and everyday development.']
];
const groups = ['All', 'Frontend', 'Backend', 'Tools'];

export function TechExplorer() {
  const [group, setGroup] = useState('All');
  const [selected, setSelected] = useState('React');
  const reduced = useReducedMotion();
  const filtered = tools.filter(t => group === 'All' || t[3] === group);
  const active = tools.find(t => t[0] === selected) || filtered[0];
  const ActiveIcon = active[1];
  function changeGroup(next) {
    setGroup(next);
    if (next !== 'All' && active[3] !== next) setSelected(tools.find(t => t[3] === next)[0]);
  }
  return <section className="interactive-tech" aria-labelledby="stack-title">
    <div className="interactive-shell">
      <header className="interactive-section-header">
        <div><span className="interactive-kicker">02 / DEVELOPMENT TOOLKIT</span><h2 id="stack-title">Built with the <span>right tools.</span></h2></div>
        <p>Explore my tech stack. Select a technology to see what I use it for.</p>
      </header>
      <div className="tech-filters" role="group" aria-label="Filter technologies">
        {groups.map(g => <button key={g} type="button" aria-pressed={group===g} onClick={()=>changeGroup(g)}>{g}</button>)}
      </div>
      <div className="tech-explorer-layout">
        <div className="tech-tile-grid">
          {filtered.map(([name, Icon, color, category]) => <motion.button key={name} type="button" className="tech-tile" aria-pressed={selected===name} onClick={()=>setSelected(name)} whileHover={reduced?undefined:{y:-3}} whileTap={reduced?undefined:{scale:.97}}>
            <Icon style={{color}} aria-hidden="true"/><span>{name}</span><small>{category}</small>
          </motion.button>)}
        </div>
        <div className="tech-detail" aria-live="polite">
          <span className="tech-detail-label"><i/> SELECTED TECHNOLOGY</span>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={active[0]} initial={reduced?false:{opacity:0,y:8}} animate={{opacity:1,y:0}} exit={reduced?undefined:{opacity:0,y:-5}} transition={{duration:.18}} className="tech-detail-content">
              <div className="tech-detail-icon"><ActiveIcon aria-hidden="true"/></div>
              <small>{active[3]}</small><h3>{active[0]}</h3><p>{active[4]}</p>
            </motion.div>
          </AnimatePresence>
          <div className="tech-detail-bottom"><span>STACK INDEX</span><span>{String(tools.indexOf(active)+1).padStart(2,'0')} / {tools.length}</span></div>
        </div>
      </div>
    </div>
  </section>;
}

const interests = ['Web application', 'Frontend experience', 'Full-stack project', 'Something else'];
export function ProjectInvitation() {
  const [choice,setChoice] = useState('');
  const surface = useRef(null);
  const reduced = useReducedMotion();
  const pointer = e => {
    if (reduced || e.pointerType === 'touch' || !surface.current) return;
    const rect = surface.current.getBoundingClientRect();
    surface.current.style.setProperty('--spot-x', ((e.clientX-rect.left)/rect.width*100)+'%');
    surface.current.style.setProperty('--spot-y', ((e.clientY-rect.top)/rect.height*100)+'%');
  };
  return <section className="interactive-invitation" aria-labelledby="invitation-title">
    <div className="invitation-surface" ref={surface} onPointerMove={pointer}>
      <div className="invitation-grid" aria-hidden="true"/>
      <div className="invitation-copy">
        <span className="invitation-kicker"><i/> OPEN TO COLLABORATION</span>
        <h2 id="invitation-title">Let's turn ideas<br/>into <em>reality.</em></h2>
        <p>Have an idea, a project or an opportunity? Let's build something meaningful together.</p>
      </div>
      <div className="invitation-controls">
        <span className="invitation-label">What are you thinking of building?</span>
        <div className="invitation-options" role="group" aria-label="Project type">
          {interests.map(item=><button key={item} type="button" aria-pressed={choice===item} onClick={()=>setChoice(choice===item?'':item)}>{item}<span aria-hidden="true">{choice===item?'✓':'+'}</span></button>)}
        </div>
        <Link className="inner-but invitation-link" to={choice?'/contact?project='+encodeURIComponent(choice):'/contact'}>Let's Talk <span aria-hidden="true">↗</span></Link>
        <p className="invitation-note" aria-live="polite">{choice?'Selected: '+choice:'Choose a project type or start a conversation.'}</p>
      </div>
    </div>
  </section>;
}
