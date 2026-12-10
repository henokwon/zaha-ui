'use client';
import { useEffect, useRef } from 'react';
import type * as Three from 'three';

export default function ZahaSculpture() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let disposed = false;
    let renderer: Three.WebGLRenderer | undefined;
    let geometry: Three.TorusKnotGeometry | undefined;
    let material: Three.MeshStandardMaterial | undefined;
    let frame = 0;
    let observer: ResizeObserver | undefined;
    if (motion.matches) return;
    import('three').then(THREE => {
      if (disposed) return;
      try {
        renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
        renderer.setClearColor(0x000000, 0);
        element.appendChild(renderer.domElement);
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(38, 1, .1, 100);
        camera.position.set(0, 0, 10);
        geometry = new THREE.TorusKnotGeometry(2.05, .53, 240, 20, 2, 3);
        material = new THREE.MeshStandardMaterial({ color: 0xd3fe83, metalness: .35, roughness: .32, wireframe: true, transparent: true, opacity: .8 });
        const form = new THREE.Mesh(geometry, material);
        scene.add(form);
        scene.add(new THREE.AmbientLight(0xffffff, 1.4));
        const light = new THREE.DirectionalLight(0xffffff, 3); light.position.set(3, 5, 8); scene.add(light);
        const resize = () => { const { clientWidth: w, clientHeight: h } = element; if (!w || !h || !renderer) return; renderer.setSize(w, h); camera.aspect = w / h; camera.updateProjectionMatrix(); };
        observer = new ResizeObserver(resize); observer.observe(element); resize();
        const draw = () => { if (!renderer) return; form.rotation.x += .0015; form.rotation.y += .002; renderer.render(scene, camera); frame = requestAnimationFrame(draw); };
        draw();
      } catch { /* CSS artwork remains visible when WebGL is unavailable. */ }
    }).catch(() => {});
    return () => { disposed = true; cancelAnimationFrame(frame); observer?.disconnect(); geometry?.dispose(); material?.dispose(); renderer?.dispose(); renderer?.domElement.remove(); };
  }, []);
  return <div ref={host} className="zaha-sculpture" aria-hidden="true"><div className="zaha-sculpture-fallback" /></div>;
}
