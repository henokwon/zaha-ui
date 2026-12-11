'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { shapePoints, shapePolygon } from '../../packages/zaha-ui/src/geometry';
import { Surface } from '../../packages/zaha-ui/src/index';
import './lab.css';

export default function ShapeLab() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const [exponent, setExponent] = useState(2.6);
  const [amplitude, setAmplitude] = useState(0.12);
  const [waves, setWaves] = useState(3);
  const points = shapePoints(exponent, amplitude, waves);
  const clipPath = shapePolygon(points);
  return <main className="lab">
    <header className="lab-header"><Link href="/">zaha ✳</Link><Link href="/docs/">Component docs ↗</Link></header>
    <div className="lab-layout">
      <section className="lab-intro"><span className="lab-eyebrow">ZAHA / DESIGN RESEARCH 01</span><h1>Give form<br /><em>to an idea.</em></h1><p>Explore how simple equations can create expressive surfaces. Adjust the parameters and make a shape your own.</p>
        <div className="lab-controls">
          <label htmlFor="contour">Contour <output>{exponent.toFixed(1)}</output><input id="contour" disabled={!ready} type="range" min="1" max="5" step="0.1" value={exponent} onChange={event => setExponent(Number(event.target.value))} /><small>From angular to rounded</small></label>
          <label htmlFor="amplitude">Wave depth <output>{Math.round(amplitude * 100)}%</output><input id="amplitude" disabled={!ready} type="range" min="0" max="0.24" step="0.01" value={amplitude} onChange={event => setAmplitude(Number(event.target.value))} /><small>How much the edge moves</small></label>
          <label htmlFor="waves">Waves <output>{waves}</output><input id="waves" disabled={!ready} type="range" min="1" max="8" step="1" value={waves} onChange={event => setWaves(Number(event.target.value))} /><small>Number of cycles around the shape</small></label>
        </div>
      </section>
      <section className="lab-stage" aria-label="Shape preview"><div className="lab-stage-top"><span>FORM STUDY / 001</span><span>LIVE GEOMETRY</span></div><div className="lab-art"><svg viewBox="0 0 100 100" role="img" aria-label={`Shape with contour ${exponent.toFixed(1)}, wave depth ${Math.round(amplitude * 100)} percent, and ${waves} waves`}><defs><linearGradient id="shape-fill" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#d5f8ae" /><stop offset="1" stopColor="#85b9a4" /></linearGradient></defs><polygon points={points.map(([x, y]) => `${x},${y}`).join(' ')} fill="url(#shape-fill)" stroke="#ecffe2" strokeWidth="0.3" /></svg></div><p>SUPERELLIPSE + RADIAL WAVE</p></section>
    </div>
    <section className="lab-output"><div><span className="lab-eyebrow">TAKE IT FURTHER</span><h2>Make it yours.</h2><p>Use this decorative clip path on a visual layer. Keep text, focus indicators and interactive controls outside the clipped area.</p></div><label htmlFor="shape-css">CSS clip path <span>SELECT TO COPY</span></label><textarea id="shape-css" readOnly rows={4} value={`clip-path: ${clipPath};`} onFocus={event => event.currentTarget.select()} /></section>
    <section className="lab-presets" aria-labelledby="preset-title"><span className="lab-eyebrow">FROM RESEARCH TO INTERFACE</span><h2 id="preset-title">Ready to use.</h2><p>Two restrained surface presets, generated from the same geometry. The content stays separate from the decorative shape.</p><div className="lab-preset-grid"><Surface preset="calm"><span>01 / CALM</span><h3>Space to focus.</h3><p>A quiet surface for everyday content.</p><a href="/docs/">Explore components ↗</a></Surface><Surface preset="flow"><span>02 / FLOW</span><h3>Room to imagine.</h3><p>A more expressive form for featured content.</p><a href="/docs/">Explore components ↗</a></Surface></div></section>
    <footer className="lab-footer"><span>DESIGNED TO BE EXPLORED</span><Link href="/">BACK TO ZAHA ↗</Link></footer>
  </main>;
}