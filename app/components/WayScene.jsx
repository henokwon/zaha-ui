'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function WayScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); }
    catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, .1, 50);
    camera.position.set(0, 0, 10);
    const orbits = new THREE.Group();
    scene.add(orbits);
    const rings = [];
    for (let i = 0; i < 3; i++) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(3.15 + i * .45, .007, 6, 160),
        new THREE.MeshBasicMaterial({ color: 0xd7bc89, transparent: true, opacity: .25 - i * .04 })
      );
      ring.rotation.set(.95 + i * .18, .28 + i * .36, i * .75);
      orbits.add(ring);
      const pearl = new THREE.Mesh(new THREE.SphereGeometry(.035, 12, 12), new THREE.MeshBasicMaterial({ color: 0xffe6b6 }));
      ring.add(pearl);
      rings.push({ ring, pearl, radius: 3.15 + i * .45, phase: i * 2.1 });
    }
    const positions = new Float32Array(160 * 3);
    for (let i = 0; i < positions.length; i += 3) {
      positions[i] = (Math.random() - .5) * 18;
      positions[i + 1] = (Math.random() - .5) * 9;
      positions[i + 2] = (Math.random() - .5) * 5 - 2;
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(geometry, new THREE.PointsMaterial({ color: 0xe7d0a1, size: .025, transparent: true, opacity: .68 }));
    scene.add(stars);
    let frame = 0, visible = false, elapsed = 0, previous = 0;
    const resize = () => {
      const width = canvas.clientWidth, height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 700 ? 14 : 10;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };
    const render = time => {
      if (!visible || document.hidden) { frame = 0; previous = 0; return; }
      if (previous) elapsed += Math.min((time - previous) / 1000, .05);
      previous = time;
      rings.forEach((item, i) => {
        const angle = item.phase + elapsed * (.15 + i * .025);
        item.pearl.position.set(Math.cos(angle) * item.radius, Math.sin(angle) * item.radius, 0);
        item.ring.rotation.z += .0008 * (i % 2 ? -1 : 1);
      });
      stars.rotation.z = elapsed * .003;
      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };
    const start = () => {
      if (visible && !document.hidden && !reduced && !frame) frame = requestAnimationFrame(render);
    };
    const observer = new IntersectionObserver(entries => {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else { cancelAnimationFrame(frame); frame = 0; previous = 0; }
    }, { threshold: .01 });
    const onVisibility = () => { if (document.hidden) { cancelAnimationFrame(frame); frame = 0; previous = 0; } else start(); };
    rings.forEach(item => item.pearl.position.set(Math.cos(item.phase) * item.radius, Math.sin(item.phase) * item.radius, 0));
    resize(); observer.observe(canvas); window.addEventListener('resize', resize); document.addEventListener('visibilitychange', onVisibility);
    return () => {
      observer.disconnect(); cancelAnimationFrame(frame); window.removeEventListener('resize', resize); document.removeEventListener('visibilitychange', onVisibility);
      scene.traverse(object => { if (object.geometry) object.geometry.dispose(); if (object.material) object.material.dispose(); });
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="way-scene" aria-hidden="true" />;
}
