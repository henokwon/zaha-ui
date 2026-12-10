const amenities = [
  { label: 'Furnished living', path: <><path d="M4 12V9a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3"/><path d="M4 11a2 2 0 0 0-2 2v4h20v-4a2 2 0 0 0-2-2 2 2 0 0 0-2 2v1H6v-1a2 2 0 0 0-2-2ZM4 17v2m16-2v2"/></> },
  { label: 'Wi-Fi', path: <><path d="M2 9a16 16 0 0 1 20 0M5 12a11 11 0 0 1 14 0M8 15a6 6 0 0 1 8 0"/><circle cx="12" cy="18" r="1"/></> },
  { label: 'Air conditioning', path: <><rect x="3" y="4" width="18" height="9" rx="2"/><path d="M6 10h12M8 16l-1 3m5-3v4m4-4 1 3"/></> },
  { label: 'Smart TV', path: <><rect x="3" y="4" width="18" height="13" rx="2"/><path d="M9 21h6m-3-4v4"/></> },
  { label: 'Swimming pool', path: <><path d="M2 16c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1M2 20c2 0 2-1 4-1s2 1 4 1 2-1 4-1 2 1 4 1 2-1 4-1M7 14V6a2 2 0 0 1 4 0M7 9h6m0 5V4a2 2 0 0 1 4 0"/></> },
  { label: 'Parking', path: <><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/></> },
];

export default function Amenities({ compact = false }) {
  return <ul className={`amenity-list${compact ? ' amenity-list--compact' : ''}`} aria-label="Property amenities">{amenities.map(item => <li key={item.label}><span className="amenity-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{item.path}</svg></span><span>{item.label}</span></li>)}</ul>;
}
