import { photo, photos } from './images';

// Sample content only. Replace with verified property information before use.
const homes = [
  { name: 'One bedroom', label: 'A SPACE OF YOUR OWN', imageUrl: photo(10), imageAlt: 'Illustrative apartment interior', description: 'A comfortable place to land, unwind, and find your own rhythm at home.' },
  { name: 'Two bedroom', label: 'ROOM FOR TOGETHER', imageUrl: photo(18), imageAlt: 'Illustrative apartment interior', description: 'Space to share the everyday, with room to enjoy a little privacy too.' },
  { name: 'Three bedroom', label: 'STAY A LITTLE LONGER', imageUrl: photo(22), imageAlt: 'Illustrative apartment interior', description: 'A generous home base for family time, shared adventures and longer stays.' },
];

export async function getHomepage() {
  return { heroLabel: 'A PLACE TO BELONG', heroTitle: 'Your place', heroEmphasis: 'to call home.', heroDescription: 'Find inspiration for your next move and discover a place that feels like yours.' };
}

export async function getApartments() { return homes; }
export async function getGallery() { return { listingPhotos: photos, originalPhotos: photos, source: 'illustrative' }; }
