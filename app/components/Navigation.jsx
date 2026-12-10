'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const links = [
  ['/explore/', 'Explore in 3D'],
  ['/residences/', 'Residences'],
  ['/experience/', 'Experience'],
  ['/gallery/', 'Gallery'],
  ['/visit/', 'Visit'],
];

export default function Navigation() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 28);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event) => { if (event.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [open]);

  return <header className={`site-nav${scrolled ? ' is-scrolled' : ''}${open ? ' menu-open' : ''}`}>
    <div className="nav-inner">
      <Link className="site-brand" href="/" onClick={() => setOpen(false)} aria-label="The Residences home">
        <span className="brand-wordmark">THE RESIDENCES<small>PLACES TO CALL HOME</small></span>
      </Link>
      <nav id="site-links" aria-label="Main navigation" className={open ? 'is-open' : ''}>
        <div className="mobile-nav-heading"><span>EXPLORE THE COLLECTION</span><span>PLACES TO CALL HOME</span></div>
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={pathname.replace(/\/$/, '') === href.replace(/\/$/, '') ? 'page' : undefined} onClick={() => setOpen(false)}>{label}<span className="mobile-nav-mark" aria-hidden="true">↗</span></Link>)}
        <Link className="mobile-enquire" href="/#enquire" onClick={() => setOpen(false)}>Enquire about renting or buying <span>↗</span></Link>
      </nav>
      <div className="nav-actions"><span className="nav-location">RENT <i /> BUY</span><Link className="site-enquire" href="/#enquire">ENQUIRE <span aria-hidden="true">↗</span></Link><button className="site-menu" type="button" aria-expanded={open} aria-controls="site-links" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(!open)}><span className="menu-label">{open ? 'CLOSE' : 'MENU'}</span><span className="menu-icon" aria-hidden="true"><i /><i /></span></button></div>
    </div>
  </header>;
}
