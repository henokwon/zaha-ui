'use client';
import { useEffect, useState } from 'react';
import { Button } from '../../packages/zaha-ui/src/index';

export default function ButtonDemo() {
  const [count, setCount] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return <div className="docs-demo-buttons"><Button disabled={!ready} onClick={() => setCount(value => value + 1)}>Take action <span aria-hidden="true">↗</span></Button><Button variant="outline" href="#card">Explore cards <span aria-hidden="true">↗</span></Button><Button size="small" disabled>Unavailable</Button><p aria-live="polite">{count ? `Activated ${count} ${count === 1 ? 'time' : 'times'}.` : 'Try the action button.'}</p></div>;
}