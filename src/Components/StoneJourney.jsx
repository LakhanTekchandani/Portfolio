import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './StoneJourney.css';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const smooth=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
const mix=(a,b,t)=>a+(b-a)*t;
const bounds=(p,w,h)=>({left:p.x-w*p.s/2,right:p.x+w*p.s/2,top:p.y-h*p.s/2,bottom:p.y+h*p.s/2});
const hit=(a,b,g)=>a.left<b.right+g&&a.right>b.left-g&&a.top<b.bottom+g&&a.bottom>b.top-g;
const blocks='.liquid-nav,.portfolio-hero-intro,.portfolio-hero-actions,.heading2,.text2,.description2,.projects-grid,.section2 .projects,.interactive-shell,.invitation-surface,.site-footer,.foot-main';

export default function StoneJourney({children}){
  const slot=useRef(null),layer=useRef(null);
  useLayoutEffect(()=>{
    const anchor=slot.current,canvas=layer.current;
    const hero=anchor?.closest('.portfolio-hero');
    if(!anchor||!canvas||!hero)return;
    const desktop=window.matchMedia('(min-width:1001px) and (min-height:620px) and (pointer:fine) and (prefers-reduced-motion:no-preference)');
    const sections=['.section2','.interactive-tech','.interactive-invitation'].map(s=>document.querySelector(s));
    const protectedNodes=Array.from(document.querySelectorAll(blocks));
    let raf=0,w=0,h=0,pose=null,alpha=0,last=0,disposed=false;
    function update(now){
      raf=0;
      if(disposed||document.hidden)return;
      const dt=last?Math.min(.05,(now-last)/1000):1/60;last=now;
      const vw=document.documentElement.clientWidth,vh=window.innerHeight;
      const ar=anchor.getBoundingClientRect(),hr=hero.getBoundingClientRect();
      const nw=Math.round(ar.width),nh=Math.round(ar.height);
      if(nw<1||nh<1){canvas.style.visibility='hidden';canvas.dataset.stoneVisible='false';return;}
      if(nw!==w||nh!==h){w=nw;h=nh;canvas.style.width=w+'px';canvas.style.height=h+'px';pose=null;alpha=0;}
      const rects=protectedNodes.map(el=>el.getBoundingClientRect()).filter(r=>r.width>0&&r.height>0&&r.bottom>0&&r.top<vh);
      const safe=(p,gap=18)=>{const b=bounds(p,w,h);return b.left>=0&&b.right<=vw&&b.top>=0&&b.bottom<=vh&&!rects.some(r=>hit(b,r,gap));};
      const home={x:ar.left+ar.width/2,y:ar.top+ar.height/2,s:1};
      const progress=smooth(-hr.top/(vh*.66));
      let goal=null,fracture=0,turn=0,heroMode=false;
      const mobile=!desktop.matches;
      if(mobile){
        const visible=ar.bottom>0&&ar.top<vh;
        canvas.style.transform='translate3d('+ar.left+'px,'+ar.top+'px,0)';
        canvas.style.clipPath='inset('+Math.max(0,-ar.top)+'px 0px '+Math.max(0,ar.bottom-vh)+'px 0px)';
        canvas.style.visibility=visible?'visible':'hidden';
        canvas.style.opacity='1';canvas.style.pointerEvents=visible?'auto':'none';
        canvas.dataset.stoneVisible=String(visible);canvas.dataset.fracture='0';canvas.dataset.turn='0';pose=null;alpha=0;return;
      }
      canvas.style.clipPath='none';
      const sr=sections.map(el=>el?.getBoundingClientRect());
      const footer=protectedNodes.find(el=>el.matches('.site-footer,.foot-main'))?.getBoundingClientRect();
      if(hr.bottom>vh*.82&&ar.bottom>0){
        heroMode=true;fracture=progress*.72;turn=progress*.85;
        // Stay in the original hero column, without choosing random positions.
        for(const scale of [1,.94,.88,.80]){
          const p={...home,s:scale};
          if(safe(p,6)){goal=p;break;}
        }
      }else if(!footer||footer.top>vh*.85){
        const phase=sr[2]&&sr[2].top<vh*.60?2:sr[1]&&sr[1].top<vh*.60?1:0;
        const section=sr[phase];
        const local=section?smooth((vh*.6-section.top)/Math.max(vh,section.height)):0;
        fracture=phase===2?mix(.55,0,local):.40+.12*Math.sin(local*Math.PI);
        turn=1+phase*1.8+local*1.8;
        // Deterministic side rail based on the actual content bounds.
        // Never hunt for small random holes between text and buttons.
        const content=rects.filter(r=>r.top<vh*.80&&r.bottom>vh*.20);
        const leftEdge=Math.min(...content.map(r=>r.left),vw);
        const rightEdge=Math.max(...content.map(r=>r.right),0);
        const leftWidth=leftEdge-36,rightWidth=vw-rightEdge-36;
        const left=phase===1;
        const rail=left?leftWidth:rightWidth;
        const scale=Math.min(.68,rail/w,(vh*.55)/h);
        // No thumbnail-sized rock. Hide if a meaningful safe rail does not exist.
        if(scale>=.34&&w*scale>=150){
          const p={x:left?18+rail/2:vw-18-rail/2,y:vh*.52,s:scale};
          if(safe(p,18))goal=p;
        }
      }
      if(!pose&&goal){pose={...goal};alpha=0;}
      let moving=false;
      if(goal&&pose){
        const k=1-Math.exp(-dt*8);
        const next={x:mix(pose.x,goal.x,k),y:mix(pose.y,goal.y,k),s:mix(pose.s,goal.s,k)};
        if(!safe(next,heroMode?6:18)||!safe(pose,heroMode?6:18)){
          // Relocate invisibly rather than sweep across content.
          alpha=0;pose={...goal};
        }else pose=next;
        moving=Math.abs(pose.x-goal.x)+Math.abs(pose.y-goal.y)+Math.abs(pose.s-goal.s)*w>.5;
      }
      const show=Boolean(goal&&pose&&safe(pose,heroMode?6:18));
      alpha=show?Math.min(1,alpha+dt*5):0;
      if(!show)pose=null;
      if(pose)canvas.style.transform='translate3d('+(pose.x-w/2)+'px,'+(pose.y-h/2)+'px,0) scale('+pose.s+')';
      canvas.style.visibility=show?'visible':'hidden';
      canvas.style.opacity=String(alpha);
      canvas.style.pointerEvents=show&&heroMode?'auto':'none';
      canvas.dataset.stoneVisible=String(show);
      canvas.dataset.fracture=String(fracture);
      canvas.dataset.turn=String(turn);
      if(moving||(show&&alpha<1))raf=requestAnimationFrame(update);
    }
    const schedule=()=>{if(!raf&&!disposed&&!document.hidden){last=0;raf=requestAnimationFrame(update);}};
    const visibility=()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else schedule();};
    const observer=new ResizeObserver(schedule);
    observer.observe(anchor);sections.filter(Boolean).forEach(el=>observer.observe(el));
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    document.addEventListener('visibilitychange',visibility);
    desktop.addEventListener('change',schedule);
    schedule();
    return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',visibility);desktop.removeEventListener('change',schedule);};
  },[]);
  return <><div ref={slot} className="portfolio-hero-stone" aria-hidden="true"/>{createPortal(<div ref={layer} className="stone-journey-layer" data-stone-journey="" data-stone-visible="false" aria-hidden="true">{children}</div>,document.body)}</>;
}
