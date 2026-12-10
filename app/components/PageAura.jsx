'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function PageAura() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, .1, 30); camera.position.z = 7;
    const group = new THREE.Group(); scene.add(group);
    const material = new THREE.MeshBasicMaterial({ color: 0xa78b67, transparent: true, opacity: .35 });
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2 + i * .25, .006, 6, 100), material);
      ring.rotation.set(.7 + i * .2, .25 + i * .35, i * .6); group.add(ring);
    }
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, visible = true;
    const resize = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); renderer.render(scene, camera); };
    const render = time => { frame = 0; if (!visible || document.hidden) return; if (!reduced) { group.rotation.y = time * .00008; group.rotation.z = Math.sin(time * .00025) * .12; } renderer.render(scene, camera); if (!reduced) frame = requestAnimationFrame(render); };
    const start = () => { if (visible && !document.hidden && !frame) frame = requestAnimationFrame(render); };
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; if (visible) start(); else { cancelAnimationFrame(frame); frame = 0; } });
    const visibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; } else start(); };
    resize(); observer.observe(canvas); window.addEventListener('resize', resize); document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', visibility); group.children.forEach(item => item.geometry.dispose()); material.dispose(); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="page-aura" aria-hidden="true" />;
}
