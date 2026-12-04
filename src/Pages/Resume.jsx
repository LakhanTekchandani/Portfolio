import React, { useState } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { FaDownload, FaFilePdf, FaExternalLinkAlt, FaPlus, FaMinus, FaCode, FaGraduationCap, FaLayerGroup, FaBullseye } from 'react-icons/fa';
import ResumeFile from '../Resume/Lakhan_Tekchandani_Resume_Updated.pdf';
import ResumePreview from '../Images/ResumePreview.png';
import './CareerPages.css';

const stats = [
  ['8+','Projects completed',FaLayerGroup,'Explore my portfolio of practical web applications.'],
  ['MERN','Tech stack',FaCode,'React, Node.js, Express and MongoDB.'],
  ['BCA','Current degree',FaGraduationCap,'My current academic qualification.'],
  ['Focused','Always learning',FaBullseye,'Continuously improving my development skills.']
];
export default function Resume(){
  const [active,setActive]=useState(0);
  const [zoom,setZoom]=useState(100);
  const ActiveIcon=stats[active][2];
  return <><Navbar/><main className="career-page">
    <header className="career-header">
      <div><span className="career-kicker">01 / CAREER PROFILE</span><h1>Resume<span>.</span></h1><p>Explore my skills, education and project experience in one place.</p></div>
      <a className="career-primary resume-download-btn" href={ResumeFile} download="Lakhan_Tekchandani_Resume_Updated.pdf"><FaDownload/> Download PDF</a>
    </header>
    <div className="career-stats" role="group" aria-label="Resume highlights">
      {stats.map(([value,label,Icon],i)=><button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}><Icon aria-hidden="true"/><strong>{value}</strong><small>{label}</small></button>)}
    </div>
    <div className="career-stat-detail" aria-live="polite"><ActiveIcon aria-hidden="true"/><span>{stats[active][3]}</span></div>
    <section className="career-resume-grid" aria-label="Resume document">
      <div className="career-document">
        <div className="career-toolbar"><span><FaFilePdf/> Resume preview</span><div className="career-zoom"><button type="button" aria-label="Zoom out" disabled={zoom<=75} onClick={()=>setZoom(z=>Math.max(75,z-25))}><FaMinus/></button><button type="button" aria-label="Reset zoom" onClick={()=>setZoom(100)}>{zoom}%</button><button type="button" aria-label="Zoom in" disabled={zoom>=175} onClick={()=>setZoom(z=>Math.min(175,z+25))}><FaPlus/></button></div></div>
        <div className="career-paper-scroll"><img src={ResumePreview} alt="Resume document preview" style={{width:zoom+'%'}} loading="lazy" decoding="async"/></div>
        <div className="career-document-foot"><span>Image preview · use PDF for full detail</span><a href={ResumeFile} target="_blank" rel="noopener noreferrer">Open PDF ↗</a></div>
      </div>
      <aside className="career-download">
        <span className="career-kicker">DOCUMENT / PDF</span><div className="career-pdf-icon"><FaFilePdf/></div><h2>Take a closer look.</h2><p>Download my resume for a detailed overview of my professional background and projects.</p>
        <dl><div><dt>Format</dt><dd>PDF</dd></div><div><dt>Layout</dt><dd>One page</dd></div><div><dt>Content</dt><dd>Skills &amp; projects</dd></div></dl>
        <a className="career-primary resume-download-btn" href={ResumeFile} download="Lakhan_Tekchandani_Resume_Updated.pdf"><FaDownload/> Download resume</a>
        <a className="career-secondary" href={ResumeFile} target="_blank" rel="noopener noreferrer"><FaExternalLinkAlt/> Open in new tab</a>
      </aside>
    </section>
  </main><Footer/></>;
}
