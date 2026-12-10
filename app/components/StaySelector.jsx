'use client';
import { useState } from 'react';
import { photo } from '../lib/images';
import Link from 'next/link';

const stays = [
  { name: 'One bedroom', mood: 'THE PRIVATE RETREAT', image: photo(2), description: 'A space of your own, with room to unwind and settle in.' },
  { name: 'Two bedroom', mood: 'A LITTLE MORE ROOM', image: photo(7), description: 'A place to share the day, with space for your own quiet moments.' },
  { name: 'Three bedroom', mood: 'MADE FOR TOGETHER', image: photo(8), description: 'A generous setting for family, friends and longer stays.' },
];
export default function StaySelector(){
  const [active,setActive]=useState(0); const stay=stays[active];
  return <section className="stay-selector"><div className="stay-header wrap"><div><p className="mini-label dark-label"><span className="line" /> THE COLLECTION</p><h2>Find a space<br /><em>that feels like you.</em></h2></div><p>From a quiet escape to time together, find your own way to stay.</p></div><div className="stay-layout wrap"><div className="stay-image"><img key={stay.image} src={stay.image} alt="Illustrative apartment interior" /><div className="stay-image-caption"><span>ILLUSTRATIVE IMAGE</span><span>THE RESIDENCES</span></div></div><div className="stay-content"><div className="stay-options" aria-label="Choose an apartment type">{stays.map((item,index)=><button key={item.name} type="button" aria-pressed={index===active} onClick={()=>setActive(index)}>{item.name}</button>)}</div><div className="stay-details" aria-live="polite"><p className="mini-label dark-label">{stay.mood}</p><h3>{stay.name}<br /><em>residence.</em></h3><p>{stay.description}</p><div className="stay-details-actions"><Link className="luxury-link" href="/residences/">DISCOVER THE RESIDENCES <span>↗</span></Link><Link href="/visit/">ENQUIRE ABOUT THIS STAY</Link></div></div><p className="stay-disclaimer">Images are illustrative. Property availability, layouts and furnishings vary.</p></div></div></section>;
}
