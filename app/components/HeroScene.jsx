'use client';

import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import * as THREE from 'three';
import { photos } from '../lib/images';

const images = photos.slice(0, 7).map(item => item.src);
const labels = photos.slice(0, 7).map(item => item.description);

function HeroGallery({ selected, onSelect, onClose }) {
  const dialog = useRef(null);
  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    dialog.current?.querySelector('button')?.focus();
    const keydown = event => {
      if (event.key === 'Escape') onClose();
      else if (event.key === 'ArrowRight') onSelect(index => (index + 1) % images.length);
      else if (event.key === 'ArrowLeft') onSelect(index => (index - 1 + images.length) % images.length);
      else if (event.key === 'Tab') {
        const buttons = [...dialog.current.querySelectorAll('button:not([disabled])')];
        if (event.shiftKey && document.activeElement === buttons[0]) { event.preventDefault(); buttons.at(-1)?.focus(); }
        else if (!event.shiftKey && document.activeElement === buttons.at(-1)) { event.preventDefault(); buttons[0]?.focus(); }
      }
    };
    document.addEventListener('keydown', keydown);
    return () => { document.removeEventListener('keydown', keydown); document.body.style.overflow = overflow; previous?.focus(); };
  }, [onClose, onSelect]);
  return createPortal(<div className="hero-gallery-backdrop" onClick={onClose}>
    <div className="hero-gallery-dialog" ref={dialog} role="dialog" aria-modal="true" aria-labelledby="hero-gallery-title" onClick={event => event.stopPropagation()}>
      <div className="hero-gallery-top"><span>THE RESIDENCES</span><button type="button" onClick={onClose} aria-label="Close photo viewer">CLOSE <span aria-hidden="true">×</span></button></div>
      <div className="hero-gallery-layout"><div className="hero-gallery-intro"><p>THE COLLECTION</p><h2 id="hero-gallery-title">A closer<br /><em>look around.</em></h2><span>Explore ideas for your next home. Images are illustrative.</span></div>
        <div className="hero-gallery-orbit"><div className="hero-gallery-photo"><img key={images[selected]} src={images[selected]} alt={`Illustrative photograph: ${labels[selected]}`} /></div><span className="hero-gallery-star" aria-hidden="true">✦</span></div>
        <div className="hero-gallery-info" aria-live="polite"><span>{String(selected + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span><h3>{labels[selected]}</h3><div className="hero-gallery-arrows"><button type="button" aria-label="Previous photo" onClick={() => onSelect(index => (index - 1 + images.length) % images.length)}>←</button><button type="button" aria-label="Next photo" onClick={() => onSelect(index => (index + 1) % images.length)}>→</button></div></div>
      </div><div className="hero-gallery-thumbs" aria-label="Choose a featured photo">{images.map((src, index) => <button type="button" key={src} className={index === selected ? 'active' : ''} aria-label={`View ${labels[index]}`} aria-pressed={index === selected} onClick={() => onSelect(index)}><img src={src} alt="" /></button>)}</div>
    </div>
  </div>, document.body);
}

export default function HeroScene() {
  const canvasRef = useRef(null);
  const [selected, setSelected] = useState(null);
  const closeGallery = useRef(() => setSelected(null)).current;
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.z = 12;
    const composition = new THREE.Group();
    scene.add(composition);
    const textures = Array(images.length).fill(null);
    const loader = new THREE.TextureLoader();
    let disposed = false;
    let frame = 0;
    const cards = [];
    const showImage = (card, index) => {
      const texture = textures[index];
      if (!texture?.image?.width || !texture.image.height) return;
      const { width, height, material } = card.userData;
      const imageAspect = texture.image.width / texture.image.height;
      const planeAspect = width / height;
      texture.repeat.set(1, 1); texture.offset.set(0, 0);
      if (imageAspect > planeAspect) { texture.repeat.x = planeAspect / imageAspect; texture.offset.x = (1 - texture.repeat.x) / 2; }
      else { texture.repeat.y = imageAspect / planeAspect; texture.offset.y = (1 - texture.repeat.y) / 2; }
      material.map = texture; material.color.set(0xffffff); material.needsUpdate = true;
      card.userData.imageIndex = index;
    };
    const planes = [
      { x: -2.45, y: -.35, z: -1.0, rotate: .17, width: 2.95, height: 4.3 },
      { x: -.78, y: .35, z: .05, rotate: .07, width: 3.15, height: 4.65 },
      { x: 1.15, y: -.18, z: -.35, rotate: -.09, width: 3.05, height: 4.35 },
      { x: 2.8, y: .45, z: -1.25, rotate: -.16, width: 2.8, height: 4.05 },
    ];
    planes.forEach((item, index) => {
      const card = new THREE.Group();
      card.position.set(item.x, item.y, item.z);
      card.rotation.y = item.rotate;
      const backing = new THREE.Mesh(new THREE.PlaneGeometry(item.width + .06, item.height + .06), new THREE.MeshBasicMaterial({ color: 0xbda47c }));
      backing.position.z = -.015;
      card.add(backing);
      const imageMaterial = new THREE.MeshBasicMaterial({ color: 0x344c43, transparent: true });
      const image = new THREE.Mesh(new THREE.PlaneGeometry(item.width, item.height), imageMaterial);
      card.add(image);
      card.userData = { ...item, phase: index * 1.1, material: imageMaterial, imageIndex: -1 };
      composition.add(card); cards.push(card);
    });
    images.forEach((_, index) => {
      const texture = loader.load(images[index], loaded => {
        if (disposed) { loaded.dispose(); return; }
        loaded.colorSpace = THREE.SRGBColorSpace;
        if (reducedMotion.matches && index < cards.length) { showImage(cards[index], index); renderer.render(scene, camera); }
      });
      textures[index] = texture;
    });
    const orbitPoints = [];
    for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2; orbitPoints.push(new THREE.Vector3(Math.cos(a) * 5.4, Math.sin(a) * 2.75, -2)); }
    const orbit = new THREE.Line(new THREE.BufferGeometry().setFromPoints(orbitPoints), new THREE.LineBasicMaterial({ color: 0xc6ad80, transparent: true, opacity: .35 }));
    orbit.rotation.z = -.17; composition.add(orbit);
    const positions = new Float32Array(150 * 3);
    for (let i = 0; i < positions.length; i += 3) { positions[i] = (Math.random() - .5) * 22; positions[i + 1] = (Math.random() - .5) * 12; positions[i + 2] = (Math.random() - .5) * 5 - 2; }
    const starGeometry = new THREE.BufferGeometry(); starGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xe6d3a6, size: .025, transparent: true, opacity: .8 })); scene.add(stars);
    let targetX = 0, targetY = 0;
    const move = event => { targetX = (event.clientX / window.innerWidth - .5) * .25; targetY = (event.clientY / window.innerHeight - .5) * .16; };
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const click = event => {
      if (event.target.closest('a, button, input, select, textarea, [role="dialog"], .hero-gallery-backdrop')) return;
      const bounds = canvas.getBoundingClientRect();
      if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) return;
      pointer.set(((event.clientX - bounds.left) / bounds.width) * 2 - 1, -((event.clientY - bounds.top) / bounds.height) * 2 + 1);
      scene.updateMatrixWorld(true); raycaster.setFromCamera(pointer, camera);
      const hit = raycaster.intersectObjects(cards, true)[0];
      const card = hit?.object.parent;
      if (card && card.userData.imageIndex >= 0) setSelected(card.userData.imageIndex);
    };
    const resize = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      if (!width || !height) return;
      renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix();
      const mobile = width < 800;
      composition.position.set(mobile ? .3 : 3.6, mobile ? -1.8 : -.05, mobile ? -3.7 : -1.4);
      composition.scale.setScalar(mobile ? .85 : 1);
      if (reducedMotion.matches) renderer.render(scene, camera);
    };
    const clock = new THREE.Clock();
    let visible = false;
    const animate = () => {
      if (document.hidden || !visible) { frame = 0; return; }
      const time = clock.getElapsedTime();
      cards.forEach((card, index) => {
        const wave = time * .55 - card.userData.phase;
        card.position.y = card.userData.y + Math.sin(wave) * .22;
        card.rotation.y = card.userData.rotate + Math.sin(wave) * .055;
        card.rotation.z = Math.sin(wave) * .018;
        const cycle = time + index * .45;
        const imageIndex = (Math.floor(cycle / 6) + index) % images.length;
        if (card.userData.imageIndex !== imageIndex) showImage(card, imageIndex);
        const phase = cycle % 6;
        card.userData.material.opacity = Math.min(1, phase / .4, (6 - phase) / .4);
      });
      composition.rotation.y += (targetX - composition.rotation.y) * .025;
      composition.rotation.x += (-targetY - composition.rotation.x) * .025;
      stars.rotation.z = time * .004;
      renderer.render(scene, camera); frame = requestAnimationFrame(animate);
    };
    const start = () => { if (visible && !document.hidden && !reducedMotion.matches && !frame) animate(); };
    const visibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else start(); };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) start(); else { cancelAnimationFrame(frame); frame = 0; } }, { threshold: .01 });
    resize(); observer.observe(canvas); window.addEventListener('resize', resize); document.addEventListener('visibilitychange', visibility); window.addEventListener('click', click);
    if (!reducedMotion.matches) window.addEventListener('pointermove', move, { passive: true });
    return () => {
      disposed = true; observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('resize', resize); window.removeEventListener('pointermove', move); window.removeEventListener('click', click); document.removeEventListener('visibilitychange', visibility);
      scene.traverse(object => { if (object.geometry) object.geometry.dispose(); if (object.material) object.material.dispose(); });
      textures.forEach(texture => texture?.dispose()); renderer.dispose();
    };
  }, []);
  return <><canvas ref={canvasRef} id="hero-canvas" role="button" tabIndex={0} aria-label="Open the property photo tour" onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); setSelected(0); } }} />{selected !== null && <HeroGallery selected={selected} onSelect={setSelected} onClose={closeGallery} />}</>;
}
