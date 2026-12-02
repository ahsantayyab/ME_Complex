import { CONTACT } from '../data/content';

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <p className="fbig" aria-hidden="true">Mervi</p>
        <div className="fgrid">
          <div><b>Mervi Event Complex</b>Your perfect venue for every special occasion — Weddings, Mehndi, Baraat, Walima and Special Events.</div>
          <div><b>Visit</b>{CONTACT.address[0]},<br />{CONTACT.address[1]}
            <a href={CONTACT.mapsLink} target="_blank" rel="noopener noreferrer" className="gold">Open in Google Maps →</a></div>
          <div><b>Contact</b>
            <a href={`tel:${CONTACT.managerTel}`}>Manager: {CONTACT.managerDisplay}</a>
            <a href={`tel:${CONTACT.officeTel}`}>Office: {CONTACT.officeDisplay}</a>
            <a href={CONTACT.tiktok} target="_blank" rel="noopener noreferrer">TikTok {CONTACT.tiktokHandle}</a></div>
          <div><b>Explore</b><a href="#hall">The Hall</a><a href="#walkthrough">Hall Film</a><a href="explore.html">3D Walkthrough</a><a href="#gallery">Gallery</a><a href="#menu">Menu</a><a href="#book">Book a Date</a></div>
        </div>
        <div className="copy">
          <span>© {new Date().getFullYear()} Mervi Event Complex, Talagang. All rights reserved.</span>
          <span>Weddings · Mehndi · Baraat · Walima · Special Events</span>
        </div>
      </div>
    </footer>
  );
}
