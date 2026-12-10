'use client';
import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';

const categories = ['All spaces', 'Bedrooms', 'Living spaces', 'Dining & kitchen', 'Bathrooms', 'Pool', 'Other spaces', 'More inspiration'];

export default function Gallery({ listingPhotos, originalPhotos }) {
  const [category, setCategory] = useState('All spaces');
  const [selected, setSelected] = useState(null);
  const closeRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const filtered = category === 'More inspiration' ? originalPhotos : category === 'All spaces' ? listingPhotos : listingPhotos.filter(image => image.categories.includes(category));
  const close = () => { setSelected(null); requestAnimationFrame(() => triggerRef.current?.focus()); };
  useEffect(() => {
    if (selected === null) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const key = event => {
      if (event.key === 'Escape') { setSelected(null); requestAnimationFrame(() => triggerRef.current?.focus()); }
      else if (event.key === 'ArrowRight') setSelected(index => (index + 1) % filtered.length);
      else if (event.key === 'ArrowLeft') setSelected(index => (index - 1 + filtered.length) % filtered.length);
      else if (event.key === 'Tab') {
        const buttons = [...dialogRef.current.querySelectorAll('button:not([disabled])')];
        if (event.shiftKey && document.activeElement === buttons[0]) { event.preventDefault(); buttons.at(-1)?.focus(); }
        else if (!event.shiftKey && document.activeElement === buttons.at(-1)) { event.preventDefault(); buttons[0]?.focus(); }
      }
    };
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); document.body.style.overflow = overflow; };
  }, [selected !== null, filtered.length]);
  return <>
    <div className="gallery-heading"><div><p className="mini-label dark-label"><span className="line" /> THE PHOTO COLLECTION</p><h2>Every space has <em>a story.</em></h2></div><p>Explore illustrative spaces and find inspiration for your next home.</p></div>
    <div className="gallery-filters" aria-label="Filter photos by space">{categories.map(item => <button key={item} type="button" className={item === category ? 'active' : ''} aria-pressed={item === category} onClick={() => { setCategory(item); setSelected(null); }}>{item}</button>)}</div>
    <div className="gallery-meta" aria-live="polite"><span>{category === 'More inspiration' ? 'MORE INSPIRATION' : `THE PHOTO COLLECTION · ${category.toUpperCase()}`}</span><span>{filtered.length} {filtered.length === 1 ? 'PHOTOGRAPH' : 'PHOTOGRAPHS'}</span></div>
    {filtered.length ? <div className="gallery-grid" key={category}>{filtered.map((image,index) => <button type="button" key={image.id} className="gallery-item" onClick={event => { triggerRef.current=event.currentTarget; setSelected(index); }} aria-label={`Open ${image.description || 'The Residences'} photo ${index+1}`}><img src={image.src} alt="" loading="lazy" /><span className="gallery-item-caption"><span><small>{String(index+1).padStart(2,'0')} / THE COLLECTION</small><strong>{image.description || 'The Residences'}</strong></span><b aria-hidden="true">↗</b></span></button>)}</div> : <p className="gallery-empty">There are no photos in this collection yet. Explore another space above.</p>}
    {selected !== null && filtered[selected] && createPortal(<div className="gallery-viewer-backdrop" onClick={close}><div className="gallery-viewer" ref={dialogRef} role="dialog" aria-modal="true" aria-label="property photo viewer" onClick={event=>event.stopPropagation()}>
      <div className="gallery-viewer-top"><span>THE RESIDENCES</span><button ref={closeRef} type="button" onClick={close} aria-label="Close photo viewer">CLOSE <span aria-hidden="true">×</span></button></div>
      <div className="gallery-viewer-main"><button type="button" className="gallery-viewer-arrow" onClick={()=>setSelected(index=>(index-1+filtered.length)%filtered.length)} aria-label="Previous photo">←</button><div className="gallery-viewer-image"><img key={filtered[selected].id} src={filtered[selected].src} alt={`Illustrative photograph: ${filtered[selected].description || 'property photograph'}`} /></div><button type="button" className="gallery-viewer-arrow" onClick={()=>setSelected(index=>(index+1)%filtered.length)} aria-label="Next photo">→</button></div>
      <div className="gallery-viewer-bottom" aria-live="polite"><div><span>{category.toUpperCase()}</span><h2>{filtered[selected].description || 'The Residences'}</h2></div><p>{String(selected+1).padStart(2,'0')} <span>/</span> {String(filtered.length).padStart(2,'0')}</p></div>
    </div></div>, document.body)}
  </>;
}
