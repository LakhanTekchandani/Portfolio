import React, { useState } from 'react';
import { FaGithub, FaLinkedin, FaEnvelope, FaRegCopy, FaCheck, FaArrowUp, FaArrowRight } from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import './Footer.css';

const email = 'lakhantekchandani400@gmail.com';
const links = [['Home','/'],['About','/about'],['Projects','/projects'],['Contact','/contact'],['Resume','/resume']];

export default function Footer() {
  const [copyStatus, setCopyStatus] = useState('');
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('Email copied');
    } catch {
      setCopyStatus('Unable to copy. Please select the address manually.');
    }
  }
  function backToTop() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
  }
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <section className="site-footer-brand">
            <h2>Lakhan</h2>
            <p>Building modern web applications clean design, efficient code and seamless user experiences.</p>
            <div className="site-footer-socials">
              <a href="https://github.com/LakhanTekchandani/" target="_blank" rel="noopener noreferrer" className="git-icon" aria-label="GitHub"><FaGithub aria-hidden="true"/></a>
              <a href="https://www.linkedin.com/in/lakhan-tekchandani-8b8558343/" target="_blank" rel="noopener noreferrer" className="linked-icon" aria-label="LinkedIn"><FaLinkedin aria-hidden="true"/></a>
              <a href={'mailto:'+email} className="mail-icon" aria-label="Email"><FaEnvelope aria-hidden="true"/></a>
            </div>
          </section>
          <nav className="site-footer-nav" aria-label="Footer navigation">
            <h2>Quick Links</h2>
            <div className="site-footer-links">
              {links.map(([label,path])=><NavLink key={path} to={path} end={path==='/'} className={({isActive})=>'site-footer-link'+(isActive?' is-active':'')}><span>{label}</span><FaArrowRight aria-hidden="true"/></NavLink>)}
            </div>
          </nav>
          <section className="site-footer-contact">
            <h2>Let's Contact</h2>
            <a className="site-footer-email" href={'mailto:'+email}>{email}</a>
            <button className="site-footer-pill" type="button" onClick={copyEmail}>{copyStatus==='Email copied'?<FaCheck aria-hidden="true"/>:<FaRegCopy aria-hidden="true"/>}{copyStatus==='Email copied'?'Copied!':'Copy Email'}</button>
            <p className="site-footer-status" role="status">{copyStatus}</p>
          </section>
        </div>
        <div className="site-footer-bottom">
          <p>© 2026 Lakhan Tekchandani.</p>
          <p>Crafted with React, Framer Motion &amp; Modern Web Technologies.</p>
          <button className="site-footer-pill site-footer-top" type="button" onClick={backToTop}>Back to Top <FaArrowUp aria-hidden="true"/></button>
        </div>
      </div>
    </footer>
  );
}
