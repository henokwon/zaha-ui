import Link from 'next/link';

export default function EnquiryCard() {
  return <section className="enquiry-section" id="enquire"><div className="enquiry-inner wrap"><div><p className="mini-label"><span className="line" /> MAKE YOURSELF AT HOME</p><h2>Find your place<br /><em>your way.</em></h2><p>Explore ideas for renting or buying and discover a space that feels right for you.</p></div><div className="enquiry-form"><p>Contact details will be available once this site is configured.</p><Link className="pill light-pill" href="/residences/">EXPLORE RESIDENCES <span>↗</span></Link></div></div></section>;
}
