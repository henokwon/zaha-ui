'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import * as THREE from 'three';
import { createBuilding } from '../lib/createBuilding';

const stops = [
  {name:'The residences', sub:'FIND YOUR SPACE', description:'Explore apartment options for days that feel like yours.', href:'/residences/', position:[1.9,3.3,3]},
  {name:'The experience', sub:'THE EVERYDAY', description:'Discover the little things that make a stay feel effortless.', href:'/experience/', position:[-1.8,1.5,3]},
  {name:'The gallery', sub:'TAKE A CLOSER LOOK', description:'Explore illustrative spaces and find inspiration for your next home.', href:'/gallery/', position:[1.6,5.8,2.1]},
  {name:'Your your neighbourhood', sub:'FIND US', description:'Find your place in the heart of a city of hills.', href:'/visit/', position:[-2.6,.5,4.3]},
];

export default function WorldExplorer(){
  const canvas=useRef(null), activeRef=useRef(0); const [active,setActive]=useState(0),[available,setAvailable]=useState(true); const router=useRouter();
  useEffect(()=>{ activeRef.current=active },[active]);
  useEffect(()=>{
    const el=canvas.current; let renderer;
    try {renderer=new THREE.WebGLRenderer({canvas:el,antialias:true,alpha:true});} catch {setAvailable(false);return;}
    renderer.setPixelRatio(Math.min(devicePixelRatio,1.5)); renderer.outputColorSpace=THREE.SRGBColorSpace;
    renderer.shadowMap.enabled=true; renderer.shadowMap.type=THREE.PCFSoftShadowMap; renderer.toneMapping=THREE.ACESFilmicToneMapping; renderer.toneMappingExposure=1.15;
    const scene=new THREE.Scene(), camera=new THREE.PerspectiveCamera(36,1,.1,100); camera.position.set(11,8.5,15); camera.lookAt(0,2.8,0);
    scene.add(new THREE.HemisphereLight(0xd7e9f2,0x7a8b75,1.8)); const sun=new THREE.DirectionalLight(0xfff0d4,2.7);sun.position.set(7,14,10);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=12;sun.shadow.camera.bottom=-9;sun.shadow.bias=-.0003;scene.add(sun);
    const group=new THREE.Group();scene.add(group);
    const disposeBuilding = createBuilding(group);
    const markers=stops.map((stop,i)=>{const marker=new THREE.Mesh(new THREE.SphereGeometry(.19,24,16),new THREE.MeshBasicMaterial({color:0xd47e52}));marker.position.set(...stop.position);marker.userData.index=i;group.add(marker);const ring=new THREE.Mesh(new THREE.TorusGeometry(.31,.025,8,40),new THREE.MeshBasicMaterial({color:0xffffff}));ring.position.copy(marker.position);ring.lookAt(camera.position);group.add(ring);return marker});
    const raycaster=new THREE.Raycaster(), pointer=new THREE.Vector2(); let frame,drag=false,moved=false,last=0,start=0; const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize=()=>{const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()};
    const draw=()=>{if(!drag&&!reduced)group.rotation.y+=.0018;markers.forEach((m,i)=>m.scale.setScalar(i===activeRef.current?1.5:1));renderer.render(scene,camera);frame=requestAnimationFrame(draw)};
    const down=e=>{drag=true;moved=false;last=start=e.clientX;el.setPointerCapture(e.pointerId)};
    const move=e=>{if(drag){if(Math.abs(e.clientX-start)>4)moved=true;group.rotation.y+=(e.clientX-last)*.009;last=e.clientX}};
    const up=e=>{drag=false;if(moved)return;const rect=el.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-((e.clientY-rect.top)/rect.height)*2+1);raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects(markers);if(hits.length)setActive(hits[0].object.userData.index)};
    resize();window.addEventListener('resize',resize);el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);draw();
    return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);el.removeEventListener('pointerdown',down);el.removeEventListener('pointermove',move);el.removeEventListener('pointerup',up);el.removeEventListener('pointercancel',up);scene.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});disposeBuilding();renderer.dispose()};
  },[]);
  return <div className="explore-stage"><div className="explore-scene"><canvas ref={canvas} aria-label="Illustrative 3D building. Drag to rotate and select a marker; the destinations are also listed beside the model." /><div className="scene-instruction">{available?'DRAG TO ROTATE · SELECT A MARKER':'3D VIEW UNAVAILABLE · CHOOSE A DESTINATION'}</div><div className="scene-compass">N<br /><span>✳</span></div></div><div className="explore-panel"><p className="mini-label dark-label">CHOOSE YOUR DESTINATION</p><div className="stop-list">{stops.map((stop,i)=><button type="button" key={stop.name} className={i===active?'active':''} aria-pressed={i===active} onClick={()=>setActive(i)}><span>0{i+1}</span><strong>{stop.name}</strong><b>↗</b></button>)}</div><div className="stop-detail" aria-live="polite"><p className="mini-label dark-label">{stops[active].sub}</p><h2>{stops[active].name}</h2><p>{stops[active].description}</p><button className="pill dark-pill" onClick={()=>router.push(stops[active].href)}>EXPLORE THIS PLACE <span>↗</span></button></div></div></div>;
}
