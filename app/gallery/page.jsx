import PageAura from '../components/PageAura';
import Gallery from '../components/Gallery';
import {getGallery} from '../lib/content';
export const metadata={title:'Gallery | The Residences'};
export default async function GalleryPage(){const gallery=await getGallery();return <main id="top" className="inner-page"><div className="page-intro wrap"><PageAura /><p className="mini-label dark-label"><span className="line" /> A CLOSER LOOK</p><h1>See the <em>whole picture.</em></h1><p>Explore ideas for your next home. These illustrative stock photos do not show available properties.</p></div><div className="wrap gallery-wrap"><Gallery listingPhotos={gallery.listingPhotos} originalPhotos={gallery.originalPhotos}/><p className="gallery-source">Illustrative stock photographs from Pexels. Property features and availability vary; contact the team for actual photos.</p></div></main>}
