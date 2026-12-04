import React, { useState, useRef } from 'react';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedin, FaCopy } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import './CareerPages.css';

const email='lakhantekchandani400@gmail.com';
const topics=['Project inquiry','Collaboration','Job opportunity','Just saying hello'];
const initialForm=()=>{const project=new URLSearchParams(window.location.search).get('project');return {name:'',email:'',subject:project?'Project inquiry':'',message:project?'I would like to discuss a '+project+'. ':''};};
export default function Contact(){
  const [formData,setFormData]=useState(initialForm);
  const [status,setStatus]=useState({type:'',message:''});
  const [isSubmitting,setIsSubmitting]=useState(false);
  const [copyStatus,setCopyStatus]=useState('');
  const busy=useRef(false);
  const handleInputChange=e=>{const {name,value}=e.target;setFormData(f=>({...f,[name]:value}));};
  const handleSubmit=async e=>{
    e.preventDefault();
    if(busy.current)return;
    if(Object.values(formData).some(v=>!v.trim())){setStatus({type:'error',message:'Please fill in all fields.'});return;}
    setStatus({type:'',message:''});busy.current=true;setIsSubmitting(true);
    try{
        await emailjs.send(
    "service_8nl9mzh",
    "template_sfc6mgo",
    {
        name: formData.name,
        email: formData.email,
        subject: formData.subject,
        message: formData.message,
    },
    "cHx8PhAXuUkkiXLin"
);


      setStatus({type:'success',message:'Message sent successfully!'});
      setFormData({name:'',email:'',subject:'',message:''});
    }catch(error){console.error(error);setStatus({type:'error',message:'Something went wrong. Please try again.'});}
    finally{busy.current=false;setIsSubmitting(false);}
  };
  const copyEmail=async()=>{try{await navigator.clipboard.writeText(email);setCopyStatus('Email copied');}catch{setCopyStatus('Could not copy. Select the email address manually.');}};
  const fields=[['name','Your name','text','Enter your name'],['email','Your email','email','you@example.com'],['subject','Subject','text','What is this regarding?']];
  const completed=Object.values(formData).filter(v=>v.trim()).length;
  return <><Navbar/><main className="career-page">
    <header className="career-header"><div><span className="career-kicker">02 / CONTACT</span><h1>Let's build<span>.</span></h1><p>I'm open to discussing new opportunities, collaborations or just a friendly hello.</p></div><a className="career-secondary" href={'mailto:'+email}><FaEnvelope/> Email me directly</a></header>
    <div className="career-contact-grid">
      <section className="career-form-panel">
        <div className="career-form-head"><div><span className="career-kicker">START A CONVERSATION</span><h2>Send a message</h2></div><span className="career-progress-label">{completed}/4 fields</span></div>
        <div className="career-form-progress" aria-hidden="true"><div style={{width:completed*25+'%'}}/></div>
        <form onSubmit={handleSubmit} className="career-form">
          <fieldset disabled={isSubmitting}><legend>What brings you here?</legend><div className="career-topics">{topics.map(t=><button type="button" key={t} aria-pressed={formData.subject===t} onClick={()=>setFormData(f=>({...f,subject:t}))}>{t}</button>)}</div>
          <div className="career-fields">{fields.map(([name,label,type,placeholder])=><div key={name} className={'career-field career-field-'+name}><label htmlFor={'career-'+name}>{label}</label><input id={'career-'+name} name={name} type={type} placeholder={placeholder} autoComplete={name==='name'?'name':name==='email'?'email':'off'} value={formData[name]} onChange={handleInputChange} required/></div>)}
          <div className="career-field career-field-message"><label htmlFor="career-message">Message <small>{formData.message.length} characters</small></label><textarea id="career-message" name="message" rows={5} value={formData.message} onChange={handleInputChange} placeholder="Tell me about your idea..." required/></div></div>
          <button className="career-primary submit-btn" type="submit" disabled={isSubmitting}><FaPaperPlane/> {isSubmitting?'Sending...':'Send message'} <span aria-hidden="true">↗</span></button></fieldset>
          {status.message&&<p role={status.type==='error'?'alert':'status'} className={'career-status '+status.type}>{status.message}</p>}
        </form>
      </section>
      <aside className="career-connect">
        <span className="career-kicker">CONNECT DIRECTLY</span><h2>Other ways to reach me.</h2><p>Choose whichever channel works best for you.</p>
        <div className="career-info"><FaEnvelope/><div><small>Email address</small><a href={'mailto:'+email}>{email}</a><button type="button" className="career-copy" onClick={copyEmail}><FaCopy/> Copy email</button><span role="status" className="career-copy-status">{copyStatus}</span></div></div>
        <div className="career-info"><FaMapMarkerAlt/><div><small>Location</small><strong>India</strong></div></div>
        <div className="career-info"><FaPaperPlane/><div><small>Response time</small><strong>I usually reply within 24 hours</strong></div></div>
        <div className="career-socials"><a href="https://github.com/LakhanTekchandani/" target="_blank" rel="noopener noreferrer"><FaGithub/> GitHub ↗</a><a href="https://www.linkedin.com/in/lakhan-tekchandani-8b8558343/" target="_blank" rel="noopener noreferrer"><FaLinkedin/> LinkedIn ↗</a></div>
      </aside>
    </div>
  </main><Footer/></>;
}
