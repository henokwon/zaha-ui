import PageAura from '../components/PageAura';
import {photo} from '../lib/images';
export const metadata={title:'Contact | The Residences'};
export default function Visit(){return <main id="top" className="inner-page"><div className="page-intro wrap"><PageAura /><p className="mini-label dark-label"><span className="line" /> GET IN TOUCH</p><h1>Find a place <em>to call home.</em></h1><p>Explore ideas for your next move.</p></div><section className="visit-layout wrap"><div className="visit-image" style={{backgroundImage:`url(${photo(24)})`}}><span>ILLUSTRATIVE IMAGE</span></div><div className="visit-copy"><p className="mini-label dark-label">CONTACT</p><h2>Let’s find your <em>next place.</em></h2><p>Contact details will be available once this site is configured.</p></div></section></main>}
