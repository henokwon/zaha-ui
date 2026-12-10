'use client';

import { lazy, Suspense, useEffect, useRef, useState } from 'react';

const WayScene = lazy(() => import('./WayScene'));

export default function LazyWayScene() {
  const sentinel = useRef(null);
  const [nearby, setNearby] = useState(false);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setNearby(true); return; }
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { setNearby(true); observer.disconnect(); }
    }, { rootMargin: '400px' });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, []);

  return <><span ref={sentinel} className="way-scene" aria-hidden="true" />{nearby && <Suspense fallback={null}><WayScene /></Suspense>}</>;
}
