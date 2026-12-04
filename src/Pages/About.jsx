import React, { useState, useRef } from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import Photo from '../Images/Photo.png'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs, FaGitAlt, FaGithub, FaBootstrap, FaMusic, FaPaintBrush, FaLaptopCode } from 'react-icons/fa'
import { GiCricketBat } from 'react-icons/gi'
import { SiExpress, SiMongodb, SiTailwindcss, SiFramer, SiPostman } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import './AboutInteractive.css'

const descriptions = {
  HTML5:'Semantic page structure and accessible interfaces.',
  CSS3:'Responsive layouts, styling and visual transitions.',
  JavaScript:'Application logic and browser interactions.',
  React:'Reusable components and interactive user interfaces.',
  'Node.js':'Server-side JavaScript and backend services.',
  Express:'API routing and middleware.',
  MongoDB:'Document-based application data.',
  Tailwind:'Utility-first responsive styling.',
  Bootstrap:'Responsive interface components.',
  Framer:'Motion and scroll-driven interactions.',
  Git:'Version control and development workflows.',
  GitHub:'Repository hosting and collaboration.',
  Postman:'API request exploration and testing.',
  'VS Code':'Code editing and debugging.'
}
const categories = { HTML5:'Frontend',CSS3:'Frontend',JavaScript:'Frontend',React:'Frontend',Tailwind:'Frontend',Bootstrap:'Frontend',Framer:'Frontend','Node.js':'Backend',Express:'Backend',MongoDB:'Backend',Git:'Tools',GitHub:'Tools',Postman:'Tools','VS Code':'Tools' }
const filters = ['All','Frontend','Backend','Tools']
const interestDetails = ['Cricket is my biggest passion beyond development.','Headphones in, world out — music is a part of my everyday life.','Creative sketching is another way I enjoy expressing ideas.','I enjoy exploring new technologies and constantly improving my skills.']

function Chapter({number,label,title,description,children}) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const {scrollYProgress} = useScroll({target:ref,offset:['start end','start center']})
  const x = useTransform(scrollYProgress,[0,1],[0,1])
  const y = useTransform(scrollYProgress,[0,1],[28,0])
  return <section ref={ref} className="ai-chapter">
    <header className="ai-heading">
      <span className="ai-kicker">{number} / {label}</span>
      <h2>{title}</h2><p>{description}</p>
      <div className="ai-rule"><motion.div style={{scaleX:reduced?1:x}}/></div>
    </header>
    <motion.div style={reduced?{}:{y}}>{children}</motion.div>
  </section>
}

export default function About(){
  const techStack = [
    { icon: <FaHtml5 />, color: '#E34F26', name: 'HTML5' },
    { icon: <FaCss3Alt />, color: '#1572B6', name: 'CSS3' },
    { icon: <FaJs />, color: '#F7DF1E', name: 'JavaScript' },
    { icon: <FaReact />, color: '#61DAFB', name: 'React' },
    { icon: <FaNodeJs />, color: '#339933', name: 'Node.js' },
    { icon: <SiExpress />, color: '#61DAFB', name: 'Express' },
    { icon: <SiMongodb />, color: '#4DB33D', name: 'MongoDB' },
    { icon: <SiTailwindcss />, color: '#38B2AC', name: 'Tailwind' },
    { icon: <FaBootstrap />, color: '#7952B3', name: 'Bootstrap' },
    { icon: <SiFramer />, color: '#00C49A', name: 'Framer' },
    { icon: <FaGitAlt />, color: '#F05032', name: 'Git' },
    { icon: <FaGithub />, color: '#111111', name: 'GitHub' },
    { icon: <SiPostman />, color: '#FF6B35', name: 'Postman' },
    { icon: <VscVscode />, color: 'rgb(3,187,248)', name: 'VS Code' },
  ]

  const journey = [
    {
      period: '2024 – Present',
      title: 'Dr. Virendra Swaroop Institute of Computer Studies',
      subtitle: 'B.Sc. Computer Science',
      active: true,
    },
    {
      period: '2023 – 2024',
      title: 'N.L. Memorial Public School',
      subtitle: 'Intermediate',
      active: false,
    },
    {
      period: 'Schooling',
      title: 'N.L. Memorial Public School',
      subtitle: 'High School',
      active: false,
    },
  ]

 const interests = [
  {
    icon: <GiCricketBat />,
    label: 'Cricket',
    desc: 'My biggest passion',
  },
  {
    icon: <FaMusic />,
    label: 'Music',
    desc: 'Headphones in, world out',
  },
  {
    icon: <FaPaintBrush />,
    label: 'Drawing',
    desc: 'Creative sketching',
  },
  {
    icon: <FaLaptopCode />,
    label: 'Learning',
    desc: 'Always improving',
  },
];

  const [focus,setFocus] = useState(0)
  const [education,setEducation] = useState(0)
  const [interest,setInterest] = useState(0)
  const [filter,setFilter] = useState('All')
  const [skill,setSkill] = useState('React')
  const reduced = useReducedMotion()
  const portrait = useRef(null)
  const activeTech = techStack.find(t=>t.name===skill)
  const stats = [
    {value:'2+',label:'Projects Completed',detail:'Explore the applications and projects I have built.',link:'/projects'},
    {value:'</>',label:'Full Stack',detail:'I build interfaces and backend services with the MERN stack.'},
    {value:'∞',label:'Always Learning',detail:'I constantly explore new tools and technologies.'}
  ]
  const movePortrait = e => {
    if(reduced || e.pointerType==='touch' || !portrait.current) return
    const r=e.currentTarget.getBoundingClientRect()
    portrait.current.style.setProperty('--rx', ((.5-(e.clientY-r.top)/r.height)*10)+'deg')
    portrait.current.style.setProperty('--ry', (((e.clientX-r.left)/r.width-.5)*12)+'deg')
    portrait.current.style.setProperty('--px', ((e.clientX-r.left)/r.width*100)+'%')
    portrait.current.style.setProperty('--py', ((e.clientY-r.top)/r.height*100)+'%')
  }
  const resetPortrait=()=>{portrait.current?.style.setProperty('--rx','0deg');portrait.current?.style.setProperty('--ry','0deg')}
  const changeFilter = f => {setFilter(f);if(f!=='All'&&categories[skill]!==f)setSkill(techStack.find(t=>categories[t.name]===f).name)}
  return <><Navbar/><main className="ai-about">
    <section className="ai-intro">
      <div className="ai-intro-copy">
        <span className="ai-kicker">01 / ABOUT ME</span>
        <h1>Who <em>I am.</em></h1>
        <p className="ai-bio">I'm a passionate full-stack developer who loves turning ideas into real-world digital experiences. I enjoy building clean, user-focused applications and constantly learning new technologies to grow and create impact.</p>
        <div className="ai-stats" role="group" aria-label="Developer highlights">
          {stats.map((s,i)=><button key={s.label} type="button" aria-pressed={focus===i} onClick={()=>setFocus(i)}><strong>{s.value}</strong><span>{s.label}</span></button>)}
        </div>
        <div className="ai-stat-detail" aria-live="polite"><span>{stats[focus].detail}</span>{stats[focus].link&&<Link to={stats[focus].link}>View projects ↗</Link>}</div>
      </div>
      <div className="ai-portrait-stage" onPointerMove={movePortrait} onPointerLeave={resetPortrait}>
        <div ref={portrait} className="ai-portrait">
          <div className="ai-portrait-image"><img src={Photo} alt="Lakhan" /><div className="ai-portrait-light" aria-hidden="true"/></div>
          <div className="ai-portrait-info"><span className="ai-kicker">DEVELOPER PROFILE</span><h2>Lakhan</h2><p>Full Stack Developer · India</p><Link to="/contact" className="ai-profile-link">Get in touch ↗</Link></div>
        </div>
      </div>
    </section>
    <Chapter number="02" label="EDUCATION" title="My journey." description="Explore the academic milestones that shaped my path into technology.">
      <div className="ai-journey">
        <div className="ai-journey-list" role="group" aria-label="Education milestones">
          {journey.map((j,i)=><button key={j.period} type="button" aria-pressed={education===i} onClick={()=>setEducation(i)}><span className="ai-node"/><span><small>{j.period}</small><strong>{j.subtitle}</strong></span><span aria-hidden="true">↗</span></button>)}
        </div>
        <div className="ai-journey-detail" aria-live="polite"><span className="ai-kicker">{journey[education].active?'CURRENT CHAPTER':'EARLIER CHAPTER'}</span><span className="ai-chapter-number" aria-hidden="true">0{education+1}</span><h3>{journey[education].title}</h3><p>{journey[education].subtitle}</p><span className="ai-period">{journey[education].period}</span></div>
      </div>
    </Chapter>
    <Chapter number="03" label="INTERESTS" title="Beyond the code." description="The things I enjoy away from my editor. Select an interest to explore it.">
      <div className="ai-interest-grid" role="group" aria-label="Personal interests">
        {interests.map((item,i)=><motion.button key={item.label} type="button" aria-pressed={interest===i} onClick={()=>setInterest(i)} whileHover={reduced?undefined:{y:-5}} className="ai-interest"><span className="ai-interest-icon">{item.icon}</span><small>0{i+1}</small><strong>{item.label}</strong><span>{item.desc}</span><span className="ai-interest-arrow" aria-hidden="true">↗</span></motion.button>)}
      </div>
      <div className="ai-interest-detail" aria-live="polite"><span className="ai-interest-icon">{interests[interest].icon}</span><div><h3>{interests[interest].label}</h3><p>{interestDetails[interest]}</p></div></div>
    </Chapter>
    <Chapter number="04" label="SKILLS" title="My development toolkit." description="Filter the technologies by category and explore how each fits into my workflow.">
      <div className="ai-filters" role="group" aria-label="Skill categories">{filters.map(f=><button key={f} type="button" aria-pressed={filter===f} onClick={()=>changeFilter(f)}>{f}</button>)}</div>
      <div className="ai-skills">
        <div className="ai-skills-grid">{techStack.filter(t=>filter==='All'||categories[t.name]===filter).map(t=><button key={t.name} type="button" aria-pressed={skill===t.name} onClick={()=>setSkill(t.name)}><span style={{color:t.color}}>{t.icon}</span><strong>{t.name}</strong></button>)}</div>
        <div className="ai-skill-detail" aria-live="polite"><span className="ai-kicker">{categories[skill]}</span><div className="ai-skill-icon">{activeTech.icon}</div><h3>{skill}</h3><p>{descriptions[skill]}</p><Link to="/projects">Explore my work ↗</Link></div>
      </div>
    </Chapter>
  </main><Footer/></>
}
