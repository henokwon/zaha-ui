'use client';
import React, { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export type NavigationLink = { label: string; href: string; current?: boolean };
export type NavigationProps = {
  brand: string;
  brandHref?: string;
  links: NavigationLink[];
  action?: ReactNode;
  label?: string;
  className?: string;
};

/** A responsive navigation with an accessible mobile menu. */
export function Navigation({ brand, brandHref = '/', links, action, label = 'Main navigation', className }: NavigationProps) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  const menuId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  function handleKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    if (event.key === 'Escape' && open) {
      setOpen(false);
      toggleRef.current?.focus();
    }
  }
  return <header className={['zaha-navigation', className].filter(Boolean).join(' ')} onKeyDown={handleKeyDown}>
    <a className="zaha-navigation-brand" href={brandHref}>{brand}</a>
    <button ref={toggleRef} className="zaha-navigation-toggle" type="button" disabled={!ready} aria-expanded={open} aria-controls={menuId} onClick={() => setOpen(value => !value)}>{open ? 'Close' : 'Menu'} <span aria-hidden="true">{open ? '×' : '☰'}</span></button>
    <nav id={menuId} className="zaha-navigation-menu" data-open={open} aria-label={label}>
      <div className="zaha-navigation-links">{links.map(link => <a key={`${link.href}:${link.label}`} href={link.href} aria-current={link.current ? 'page' : undefined} onClick={() => setOpen(false)}>{link.label}</a>)}</div>
      {action && <div className="zaha-navigation-action">{action}</div>}
    </nav>
  </header>;
}