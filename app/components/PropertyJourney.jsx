'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import * as THREE from 'three';

const exterior = 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800';
const destinations = {
  '/': ['WELCOME HOME', 'Begin your journey', '/explore/'],
  '/explore': ['THE BUILDING', 'Discover the residences', '/residences/'],
  '/residences': ['ROOM TO FEEL AT HOME', 'The experience', '/experience/'],
  '/experience': ['THE EXPERIENCE', 'See the gallery', '/gallery/'],
  '/gallery': ['A CLOSER LOOK', 'Find us in your neighbourhood', '/visit/'],
  '/visit': ['YOUR PLACE IN THE COLLECTION', 'Explore in 3D', '/explore/'],
};

function BuildingObject({ paused }) {
  const canvasRef = useRef(null);
  const pausedRef = useRef(paused);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => {
    const canvas = canvasRef.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 50); camera.position.z = 8;
    const object = new THREE.Group(); scene.add(object);
    const frame = new THREE.Mesh(new THREE.BoxGeometry(3.15, 2.35, .14), new THREE.MeshBasicMaterial({ color: 0xbda47b }));
    object.add(frame);
    const material = new THREE.MeshBasicMaterial({ color: 0x314f43 });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(3.04, 2.24), material); face.position.z = .075; object.add(face);
    let disposed = false;
    const texture = new THREE.TextureLoader().load(exterior, loaded => {
      if (disposed) { loaded.dispose(); return; }
      loaded.colorSpace = THREE.SRGBColorSpace;
      material.map = loaded; material.color.set(0xffffff); material.needsUpdate = true;
      renderer.render(scene, camera);
    });
    const halo = new THREE.Mesh(new THREE.TorusGeometry(2.15, .009, 6, 100), new THREE.MeshBasicMaterial({ color: 0xd8c096, transparent: true, opacity: .65 }));
    halo.rotation.set(.6, .2, -.4); scene.add(halo);
    const star = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 12), new THREE.MeshBasicMaterial({ color: 0xf5dfb6 })); halo.add(star); star.position.x = 2.15;
    const resize = () => { const w=canvas.clientWidth,h=canvas.clientHeight; if (!w || !h) return; renderer.setSize(w,h,false); camera.aspect=w/h; camera.updateProjectionMatrix(); renderer.render(scene,camera); };
    let animation=0, elapsed=0, previous=0, visible=true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const draw = time => {
      if (!visible || document.hidden) { animation=0; previous=0; return; }
      if (previous && !pausedRef.current && !reduced) elapsed += Math.min((time-previous)/1000,.05);
      previous=time;
      object.rotation.y = reduced ? 0 : Math.sin(elapsed*.55)*.13;
      object.rotation.x = reduced ? 0 : Math.sin(elapsed*.4)*.045;
      object.position.y = reduced ? 0 : Math.sin(elapsed*.8)*.08;
      halo.rotation.z = -.4 + elapsed*.08;
      renderer.render(scene,camera);
      if (!reduced) animation=requestAnimationFrame(draw); else animation=0;
    };
    const start=()=>{if(visible && !document.hidden && !animation) animation=requestAnimationFrame(draw)};
    const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();else{cancelAnimationFrame(animation);animation=0;previous=0}},{threshold:.01});
    const onVisibility=()=>{if(document.hidden){cancelAnimationFrame(animation);animation=0;previous=0}else start()};
    resize(); observer.observe(canvas); window.addEventListener('resize',resize); document.addEventListener('visibilitychange',onVisibility);
    return ()=>{disposed=true;observer.disconnect();cancelAnimationFrame(animation);window.removeEventListener('resize',resize);document.removeEventListener('visibilitychange',onVisibility);scene.traverse(item=>{if(item.geometry)item.geometry.dispose();if(item.material)item.material.dispose()});texture.dispose();renderer.dispose()};
  }, []);
  return <div className="journey-art"><img src={exterior} alt="" /><canvas ref={canvasRef} aria-hidden="true" /></div>;
}

export default function PropertyJourney() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const [closed,setClosed] = useState(false);
  const [paused,setPaused] = useState(false);
  const [started,setStarted] = useState(false);
  const stop = destinations[pathname] || destinations['/'];
  useEffect(()=>{ const timer=window.setTimeout(()=>setStarted(true),1600); return ()=>window.clearTimeout(timer); },[]);
  if (!started) return null;
  if (closed) return <button className="journey-restore" type="button" onClick={()=>setClosed(false)} aria-label="Show the journey">EXPLORE THE COLLECTION <span>✦</span></button>;
  return <aside className="journey-guide" aria-label="Explore the collection" key={pathname}>
    <div className="journey-controls"><span>THE RESIDENCES</span><div><button type="button" aria-label={paused ? 'Resume building animation' : 'Pause building animation'} onClick={()=>setPaused(!paused)}>{paused?'▶':'Ⅱ'}</button><button type="button" aria-label="Hide the journey" onClick={()=>setClosed(true)}>×</button></div></div>
    <BuildingObject paused={paused} />
    <div className="journey-bottom"><div><p>{stop[0]}</p><Link href={stop[2]}>{stop[1]} <span>↗</span></Link></div><span className="journey-star" aria-hidden="true">✦</span></div>
  </aside>;
}
