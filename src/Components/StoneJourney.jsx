import React, { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import './StoneJourney.css';

const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const ease=v=>{v=clamp(v,0,1);return v*v*(3-2*v);};
const mix=(a,b,t)=>a+(b-a)*t;

export function JourneyChapter({side,name,children}){
  return <div className={'journey-chapter journey-'+side} data-journey-chapter={name}>
    <div className="journey-content">{children}</div>
    <div className="journey-stage" data-journey-side={side} aria-hidden="true"/>
  </div>;
}
export function JourneyBridge({from,to}){
  return <div className="journey-bridge" data-journey-from={from} data-journey-to={to} aria-hidden="true"/>;
}

export default function StoneJourney({children}){
  const slot=useRef(null),layer=useRef(null);
  useLayoutEffect(()=>{
    const anchor=slot.current,canvas=layer.current,root=anchor?.closest('.home-stone-story');
    if(!anchor||!canvas||!root)return;
    const hero=anchor.closest('.portfolio-hero');
    const media=window.matchMedia('(min-width:1001px) and (prefers-reduced-motion:no-preference)');
    const stages=Array.from(root.querySelectorAll('.journey-stage,.journey-bridge'));
    const rails=Object.fromEntries(Array.from(root.querySelectorAll('.journey-stage')).map(el=>[el.parentElement.dataset.journeyChapter,el]));
    let raf=0,disposed=false,w=0,h=0;
    const hide=()=>{canvas.style.visibility='hidden';canvas.dataset.stoneVisible='false';canvas.style.pointerEvents='none';};
    function update(){
      raf=0;
      if(disposed||document.hidden){hide();return;}
      const ar=anchor.getBoundingClientRect(),hr=hero.getBoundingClientRect();
      const vw=document.documentElement.clientWidth,vh=window.innerHeight;
      const nav=root.querySelector('.liquid-nav')?.getBoundingClientRect();
      const top=Math.max(0,(nav?.bottom||0)+16),bottom=vh;
      if(ar.width<1||ar.height<1||bottom<=top){hide();return;}
      const nw=Math.round(ar.width),nh=Math.round(ar.height);
      if(w!==nw||h!==nh){w=nw;h=nh;canvas.style.width=w+'px';canvas.style.height=h+'px';}
      const cy=top+(bottom-top)*.49;
      const scroll=window.scrollY;
      const heroX=ar.left+ar.width/2;
      const stageRects=stages.map(el=>({el,r:el.getBoundingClientRect()}));
      const left=rails.tech?.getBoundingClientRect();
      const right=rails.projects?.getBoundingClientRect();
      const railWidth=Math.min(left?.width||0,right?.width||0);
      const s=Math.min(.95,(railWidth-24)/w,(bottom-top-36)/h);
      const railX=side=>side==='hero'?heroX:side==='left'?(left.left+left.right)/2:(right.left+right.right)/2;
      let x=heroX,y=ar.top+ar.height/2,scale=1,clip=ar,fracture=0,turn=0,alpha=1;
      const active=media.matches&&s>0&&left&&right;
      if(active){
        const entry=stageRects.find(({r})=>r.top<=cy&&r.bottom>cy);
        const first=stageRects.find(({el})=>el.dataset.journeyFrom==='hero')?.r;
        const hs=first?Math.min(s,(first.height-32)/h):s;
        const half=h*hs/2;
        if(first&&first.height>0&&first.top<vh&&first.bottom>cy-half){
          const start=cy-half-8;
          const travel=Math.max(1,first.height-2*half-16);
          const p=ease((start-first.top)/travel);
          const approach=ease((vh-first.top)/Math.max(1,vh-start));
          x=mix(heroX,railX('right'),p);
          y=mix(ar.top+ar.height/2,cy,approach);
          scale=mix(1,hs,approach);
          fracture=mix(.65,.52,p);
          turn=scroll/Math.max(1,vh)*1.1;
          if(p<=0)clip={left:ar.left,right:ar.right,top:Math.min(ar.top,first.top),bottom:first.bottom};
          else if(p>=1)clip={left:right.left,right:right.right,top:first.top,bottom:right.bottom};
          else clip=first;
        }else if(entry&&entry.el.classList.contains('journey-bridge')){
          const {el,r}=entry;
          // Change sides only in the dedicated, content-free transition band.
          const margin=h*s/2+12;
          const t=ease((cy-r.top-margin)/Math.max(1,r.height-2*margin));
          x=mix(railX(el.dataset.journeyFrom),railX(el.dataset.journeyTo),t);
          y=cy;scale=s;clip=r;
          fracture=.52+.14*Math.sin(t*Math.PI);
          turn=scroll/Math.max(1,vh)*1.1;
        }else if(entry){
          const r=entry.r;
          x=(r.left+r.right)/2;y=cy;scale=s;clip=r;
          const chapter=entry.el.parentElement.dataset.journeyChapter;
          const p=ease((cy-r.top)/Math.max(1,r.height));
          fracture=chapter==='contact'?.52*(1-p):.38+.16*Math.sin(p*Math.PI);
          turn=scroll/Math.max(1,vh)*1.1;
        }else if(hr.bottom>top&&ar.bottom>top){
          const p=ease(-hr.top/(vh*.42));
          fracture=p*.65;turn=p*.8;
          // The original hero canvas remains in its original grid column.
          alpha=1;
        }else{hide();return;}
      }else if(ar.bottom<=top||ar.top>=vh){hide();return;}
      // A strict rectangular crop keeps every shard inside the reserved region,
      // even at section boundaries, rapid scroll, or unusual viewport sizes.
      const l=x-w*scale/2,t=y-h*scale/2,r=l+w*scale,b=t+h*scale;
      const cl=Math.max(l,clip.left,0),ct=Math.max(t,clip.top,top);
      const cr=Math.min(r,clip.right,vw),cb=Math.min(b,clip.bottom,bottom);
      if(cr<=cl||cb<=ct){hide();return;}
      const cut=[(ct-t)/scale,(r-cr)/scale,(b-cb)/scale,(cl-l)/scale].map(v=>Math.max(0,v).toFixed(2)+'px');
      canvas.style.clipPath='inset('+cut.join(' ')+')';
      canvas.style.transform='translate3d('+(x-w/2)+'px,'+(y-h/2)+'px,0) scale('+scale+')';
      canvas.style.opacity=String(alpha);
      canvas.style.visibility='visible';
      canvas.style.pointerEvents=clip===ar?'auto':'none';
      canvas.dataset.stoneVisible='true';
      canvas.dataset.fracture=String(fracture);
      canvas.dataset.turn=String(turn);
    }
    const schedule=()=>{if(!raf&&!disposed)raf=requestAnimationFrame(update);};
    const visibility=()=>{if(document.hidden)hide();else schedule();};
    const observer=new ResizeObserver(schedule);
    [anchor,root,...stages].forEach(el=>observer.observe(el));
    window.addEventListener('scroll',schedule,{passive:true});
    window.addEventListener('resize',schedule);
    document.addEventListener('visibilitychange',visibility);
    media.addEventListener('change',schedule);
    update();
    return()=>{disposed=true;cancelAnimationFrame(raf);observer.disconnect();window.removeEventListener('scroll',schedule);window.removeEventListener('resize',schedule);document.removeEventListener('visibilitychange',visibility);media.removeEventListener('change',schedule);};
  },[]);
  return <><div ref={slot} className="portfolio-hero-stone" aria-hidden="true"/>{createPortal(<div ref={layer} className="stone-journey-layer" data-stone-journey="" data-stone-visible="false" aria-hidden="true">{children}</div>,document.body)}</>;
}
