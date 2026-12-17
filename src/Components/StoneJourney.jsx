import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './StoneJourney.css';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
const mix=(a,b,t)=>a+(b-a)*t;
const intersects=(a,b,gap)=>a.left<b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;
const bounds=(p,w,h)=>({left:p.x-w*p.s/2,right:p.x+w*p.s/2,top:p.y-h*p.s/2,bottom:p.y+h*p.s/2});
const protectedSelectors=[
  '.liquid-nav', '.portfolio-hero-intro', '.portfolio-hero-actions',
  '.section2 .heading2','.section2 .text2','.section2 .description2',
  '.projects-grid','.section2 .projects',
  '.interactive-section-header','.tech-filters','.tech-explorer-layout',
  '.invitation-surface','.site-footer','.foot-main',
  'a','button','input','textarea','select','h1','h2','h3','p'
].join(',');

export default function StoneJourney({children}){
  const slot=useRef(null),layer=useRef(null);
  useLayoutEffect(()=>{
    const anchor=slot.current,canvas=layer.current;
    if(!anchor||!canvas)return;
    const hero=anchor.closest('.portfolio-hero');
    if(!hero)return;
    const desktop=window.matchMedia('(min-width:1001px) and (min-height:620px) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    let frame=0,last=0,pose=null,alpha=0,w=0,h=0,disposed=false;
    const snap=()=>{pose=null;alpha=0;};
    function update(now){
      frame=0;
      if(disposed||document.hidden)return;
      const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;
      const vw=document.documentElement.clientWidth,vh=window.innerHeight;
      const ar=anchor.getBoundingClientRect();
      if(ar.width<1||ar.height<1){canvas.style.visibility='hidden';canvas.dataset.stoneVisible='false';return;}
      const nw=Math.round(ar.width),nh=Math.round(ar.height);
      if(nw!==w||nh!==h){w=nw;h=nh;canvas.style.width=w+'px';canvas.style.height=h+'px';snap();}
      const hr=hero.getBoundingClientRect();
      const homePose={x:ar.left+ar.width/2,y:ar.top+ar.height/2,s:1};
      const obstacles=Array.from(document.querySelectorAll(protectedSelectors)).filter(el=>!canvas.contains(el)).map(el=>el.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0&&r.bottom>0&&r.top<vh&&r.right>0&&r.left<vw);
      const safe=(p,gap=24)=>{
        if(!p||p.s<=0)return false;
        const b=bounds(p,w,h);
        return b.left>=0&&b.right<=vw&&b.top>=0&&b.bottom<=vh&&!obstacles.some(r=>intersects(b,r,gap));
      };
      const section2=document.querySelector('.section2');
      const tech=document.querySelector('.interactive-tech');
      const invite=document.querySelector('.interactive-invitation');
      const footer=document.querySelector('.site-footer,.foot-main');
      const sr=section2?.getBoundingClientRect(),tr=tech?.getBoundingClientRect(),ir=invite?.getBoundingClientRect(),fr=footer?.getBoundingClientRect();
      let goal=null,fracture=0,turn=0,heroMode=false;
      if(!desktop.matches){
        // Preserve native hero layout and crop to its original slot on narrow devices.
        canvas.style.clipPath='inset('+Math.max(0,-ar.top)+'px 0px '+Math.max(0,ar.bottom-vh)+'px 0px)';
        canvas.style.transform='translate3d('+ar.left+'px,'+ar.top+'px,0)';
        canvas.style.opacity='1';
        const visible=ar.bottom>0&&ar.top<vh;
        canvas.style.visibility=visible?'visible':'hidden';
        canvas.style.pointerEvents=visible?'auto':'none';
        canvas.dataset.stoneVisible=String(visible);
        canvas.dataset.fracture='0';canvas.dataset.turn='0';snap();
        frame=requestAnimationFrame(update);return;
      }
      canvas.style.clipPath='none';
      const heroProgress=smooth(-hr.top/(vh*.66));
      if(hr.bottom>vh*.85&&ar.bottom>0){
        heroMode=true;fracture=heroProgress;turn=heroProgress*.75;
        // The original hero slot is preferred, but the whole canvas must clear content.
        for(const scale of [1,.96,.90,.80,.70]){
          const p={...homePose,s:scale};
          if(safe(p,scale===1?8:24)){goal=p;break;}
        }
      }else if(!fr||fr.top>vh*.77){
        const inInvite=ir&&ir.top<vh*.68;
        const inTech=tr&&tr.top<vh*.68;
        const phase=inInvite?2:inTech?1:0;
        const section=inInvite?ir:inTech?tr:sr;
        const progress=section?smooth((vh*.68-section.top)/Math.max(vh*.5,section.height)):0;
        fracture=inInvite?mix(.70,0,progress):inTech?.48+.18*Math.sin(progress*Math.PI):.65+.22*Math.sin(progress*Math.PI);
        turn=1.1+phase*1.6+progress*1.5;
        const left=phase===1;
        // Use the widest existing empty area. Never reserve space or cover a card.
        const candidates=[];
        const yList=[vh*.46,vh*.62,vh*.30,vh*.80,vh*.19];
        for(const scale of [.66,.55,.45,.36,.28,.22,.17]){
          const hw=w*scale/2;
          const preferred=left?hw+26:vw-hw-26;
          const opposite=left?vw-hw-26:hw+26;
          for(const x of [preferred,opposite,vw*.5,vw*.25,vw*.75])for(const y of yList){
            const p={x,y,s:scale};
            if(safe(p))candidates.push({p,score:scale*1000+(x===preferred?100:0)-Math.abs(y-vh*.46)*.1-(pose?Math.hypot(pose.x-x,pose.y-y)*.13:0)});
          }
        }
        candidates.sort((a,b)=>b.score-a.score);
        goal=candidates[0]?.p||null;
      }
      if(!pose&&goal)pose={...goal};
      if(pose&&goal){
        const k=1-Math.exp(-dt*9);
        const next={x:mix(pose.x,goal.x,k),y:mix(pose.y,goal.y,k),s:mix(pose.s,goal.s,k)};
        // Check the full rendered rectangle at every intermediate frame.
        // A blocked path is never traversed visibly; relocate only while hidden.
        if(!safe(next,heroMode?8:24)||!safe(pose,heroMode?8:24)){
          alpha=0;pose={...goal};
        }else pose=next;
      }
      const canShow=Boolean(goal&&pose&&safe(pose,heroMode?8:24));
      // Hard visibility gate is deliberate: a fast scroll must not reveal even one overlapping frame.
      alpha=canShow?Math.min(1,alpha+dt*5):0;
      if(pose){
        canvas.style.transform='translate3d('+(pose.x-w/2)+'px,'+(pose.y-h/2)+'px,0) scale('+pose.s+')';
      }
      canvas.style.visibility=canShow?'visible':'hidden';
      canvas.style.opacity=String(alpha);
      canvas.style.pointerEvents=canShow&&heroMode?'auto':'none';
      canvas.dataset.stoneVisible=String(canShow);
      canvas.dataset.fracture=String(clamp(fracture,0,1));
      canvas.dataset.turn=String(turn);
      frame=requestAnimationFrame(update);
    }
    const wake=()=>{if(!frame&&!disposed&&!document.hidden){last=0;frame=requestAnimationFrame(update);}};
    const visibility=()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;}else wake();};
    // Hide immediately during scroll/resize until the next geometry check.
    const invalidate=()=>{canvas.style.visibility='hidden';wake();};
    window.addEventListener('scroll',invalidate,{passive:true});
    window.addEventListener('resize',invalidate);
    document.addEventListener('visibilitychange',visibility);
    desktop.addEventListener('change',invalidate);
    wake();
    return()=>{disposed=true;cancelAnimationFrame(frame);window.removeEventListener('scroll',invalidate);window.removeEventListener('resize',invalidate);document.removeEventListener('visibilitychange',visibility);desktop.removeEventListener('change',invalidate);};
  },[]);
  return <><div ref={slot} className="portfolio-hero-stone" aria-hidden="true"/>{createPortal(<div ref={layer} className="stone-journey-layer" data-stone-journey="" data-stone-visible="false" aria-hidden="true">{children}</div>,document.body)}</>;
}
