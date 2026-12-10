'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function MotionObserver() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll('.world-intro, .feature-copy, .stay-header, .stay-layout, .home-quote, .enquiry-inner, .page-intro, .residence-row, .gallery-item, .film-intro, .visit-layout');
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('motion-arrived'); observer.unobserve(entry.target); }
    }), { threshold: 0.12 });
    elements.forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, [pathname]);
  return null;
}
