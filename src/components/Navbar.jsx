import { useEffect, useState } from 'react';
import { NAV, CONTACT } from '../data/content';
import { PhoneIcon } from './Icons';

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    );
    NAV.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => {
      window.removeEventListener('scroll', onScroll);
      io.disconnect();
    };
  }, []);

  return (
    <nav className={`nav${solid ? ' solid' : ''}`}>
      <div className="topbar">
        <div className="wrap topin">
          <span>Rawalpindi Road, Near ADC, Talagang</span>
          <a href={`tel:${CONTACT.managerTel}`}><PhoneIcon /> Hall Manager: {CONTACT.managerDisplay}</a>
        </div>
      </div>
      <div className="wrap navin">
        <a className="brand" href="#home" aria-label="Mervi Event Complex — home">
          Mervi <small>EVENT COMPLEX</small>
        </a>
        <ul className={`links${open ? ' open' : ''}`} onClick={(e) => e.target.tagName === 'A' && setOpen(false)}>
          {NAV.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'on' : ''}>{label}</a>
            </li>
          ))}
          <li><a href="explore.html" className="l3d">3D Walkthrough</a></li>
        </ul>
        <a className="btn navcta" href="#book">Book Your Date</a>
        <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
          <span /><span />
        </button>
      </div>
    </nav>
  );
}
