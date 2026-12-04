import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import './FooterParticleFlow.css';

const vertexShader = `
attribute float aSeed;
attribute float aSize;
uniform float uTime;
uniform float uDpr;
uniform vec2 uPointer;
uniform float uHover;
uniform vec2 uViewport;
varying float vAlpha;
varying float vDepth;
void main(){
  vec3 p=position;
  float phase=aSeed*6.2831853;
  p.y+=sin(p.x*2.8+uTime*1.35+p.z*2.2)*.13;
  p.z+=cos(p.y*4.0+uTime*.9+phase)*.075;
  vDepth=clamp((p.z+1.8)/3.6,0.0,1.0);
  vec4 mv=modelViewMatrix*vec4(p,1.0);
  vec4 clip=projectionMatrix*mv;
  vec2 ndc=clip.xy/clip.w;
  vec2 delta=(ndc-uPointer)*vec2(uViewport.x/max(uViewport.y,1.0),1.0);
  float d=length(delta);
  float influence=exp(-d*d*4.5)*uHover;
  vec2 away=delta/(d+.08);
  clip.xy+=away*influence*.24*clip.w;
  gl_Position=clip;
  gl_PointSize=clamp(aSize*uDpr*(8.8/max(2.0,-mv.z))*(1.0+influence*.65)*1.16,2.24*uDpr,6.8*uDpr);
  vAlpha=(.62+.38*aSeed)*(.84+.16*sin(uTime*1.15+phase)*sin(uTime*1.15+phase));
}
`;
const fragmentShader = `
varying float vAlpha;
varying float vDepth;
void main(){
  float r=length(gl_PointCoord-vec2(.5));
  float edge=1.0-smoothstep(.39,.5,r);
  vec3 green=mix(vec3(.10,.48,.015),vec3(.2470588,1.0,0.0),smoothstep(.2,.85,vDepth));
  gl_FragColor=vec4(green,edge*vAlpha);
}
`;

export default function FooterParticleFlow(){
  const hostRef=useRef(null);
  useEffect(()=>{
    const host=hostRef.current;
    const footer=host?.parentElement;
    if(!host||!footer)return;
    const media=window.matchMedia('(max-width:700px), (pointer:coarse)');
    const reduced=window.matchMedia('(prefers-reduced-motion:reduce)');
    let renderer;
    try{renderer=new THREE.WebGLRenderer({alpha:true,antialias:false,powerPreference:'low-power'});}
    catch{return;} // White footer remains usable without WebGL.
    renderer.setClearColor(0xffffff,0);
    host.appendChild(renderer.domElement);
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(42,1,.1,50);
    camera.position.set(0,0,7.6);
    const geometry=new THREE.BufferGeometry();
    const count=media.matches?1600:6000;
    const positions=new Float32Array(count*3);
    const seeds=new Float32Array(count);
    const sizes=new Float32Array(count);
    // Uniformly sample the upper hemisphere, rather than a flat ring.
    for(let i=0;i<count;i++){
      const y=Math.random();
      const phi=Math.random()*Math.PI*2;
      const radial=Math.sqrt(1-y*y);
      positions[i*3]=Math.cos(phi)*radial*3.5;
      positions[i*3+1]=y*2.15-1.18;
      positions[i*3+2]=Math.sin(phi)*radial*1.8;
      seeds[i]=Math.random();
      sizes[i]=1.65+Math.pow(Math.random(),2)*2.7;
    }
    geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));
    geometry.setAttribute('aSeed',new THREE.BufferAttribute(seeds,1));
    geometry.setAttribute('aSize',new THREE.BufferAttribute(sizes,1));
    const uniforms={uTime:{value:0},uDpr:{value:1},uPointer:{value:new THREE.Vector2(3,3)},uHover:{value:0},uViewport:{value:new THREE.Vector2(1,1)}};
    const material=new THREE.ShaderMaterial({uniforms,vertexShader,fragmentShader,transparent:true,depthWrite:false,depthTest:false,blending:THREE.NormalBlending});
    const dome=new THREE.Points(geometry,material);
    dome.frustumCulled=false;
    scene.add(dome);
    let visible=false,frame=0,last=0,time=0,hover=0,disposed=false;
    const target=new THREE.Vector2(3,3);
    function resize(){
      if(disposed)return;
      const w=Math.max(1,host.clientWidth),height=Math.max(1,host.clientHeight);
      const dpr=Math.min(window.devicePixelRatio||1,media.matches?1:1.5);
      renderer.setPixelRatio(dpr);
      renderer.setSize(w,height,false);
      uniforms.uDpr.value=dpr;
      uniforms.uViewport.value.set(w,height);
      camera.aspect=w/height;
      camera.updateProjectionMatrix();
      // Fit dome to the full footer width and keep its crest below the top edge.
      const halfHeight=Math.tan(THREE.MathUtils.degToRad(camera.fov/2))*camera.position.z;
      dome.scale.set(Math.max(.6,halfHeight*camera.aspect/3.5*1.04),halfHeight/2.15*1.0725,1);
      dome.position.y=-halfHeight*.75;
      renderer.render(scene,camera);
    }
    function tick(now){
      frame=0;
      if(disposed||!visible||document.hidden||reduced.matches)return;
      const dt=last?Math.min(.05,(now-last)/1000):0;
      if(media.matches&&last&&now-last<30){frame=requestAnimationFrame(tick);return;}
      last=now;time+=dt;
      uniforms.uTime.value=time;
      uniforms.uPointer.value.lerp(target,.12);
      uniforms.uHover.value+=(hover-uniforms.uHover.value)*.10;
      dome.rotation.y=Math.sin(time*.28)*.19;
      renderer.render(scene,camera);
      frame=requestAnimationFrame(tick);
    }
    function stop(){if(frame)cancelAnimationFrame(frame);frame=0;last=0;}
    function sync(){stop();if(visible&&!document.hidden&&!reduced.matches&&!disposed)frame=requestAnimationFrame(tick);else if(visible&&!document.hidden&&!disposed)renderer.render(scene,camera);}
    function move(e){
      if(reduced.matches||e.pointerType==='touch')return;
      const r=host.getBoundingClientRect();
      target.set((e.clientX-r.left)/Math.max(1,r.width)*2-1,1-(e.clientY-r.top)/Math.max(1,r.height)*2);
      hover=1;
    }
    function leave(){hover=0;}
    const ro=typeof ResizeObserver!=='undefined'?new ResizeObserver(resize):null;
    ro?.observe(host);
    const io=typeof IntersectionObserver!=='undefined'?new IntersectionObserver(entries=>{visible=entries.some(e=>e.isIntersecting);sync();}):null;
    if(io)io.observe(host);else{visible=true;sync();}
    footer.addEventListener('pointermove',move,{passive:true});
    footer.addEventListener('pointerleave',leave);
    window.addEventListener('resize',resize);
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener('change',sync);
    resize();
    return()=>{
      disposed=true;stop();io?.disconnect();ro?.disconnect();
      footer.removeEventListener('pointermove',move);
      footer.removeEventListener('pointerleave',leave);
      window.removeEventListener('resize',resize);
      document.removeEventListener('visibilitychange',sync);
      reduced.removeEventListener('change',sync);
      geometry.dispose();material.dispose();renderer.dispose();
      renderer.domElement.remove();
    };
  },[]);
  return <div ref={hostRef} className="footer-particle-flow" aria-hidden="true"/>;
}
