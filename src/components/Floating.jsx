import { CONTACT } from '../data/content';
import { PhoneIcon, WhatsAppIcon } from './Icons';

export default function Floating() {
  return (
    <>
      <a className="fab wa" href={`https://wa.me/${CONTACT.managerWhatsApp}`} target="_blank" rel="noopener noreferrer" aria-label="Chat with the hall manager on WhatsApp"><WhatsAppIcon /></a>
      <div className="mobilebar">
        <a href={`tel:${CONTACT.managerTel}`}><PhoneIcon /> Call Manager</a>
        <a href={`https://wa.me/${CONTACT.managerWhatsApp}`} target="_blank" rel="noopener noreferrer" className="wab"><WhatsAppIcon /> WhatsApp</a>
      </div>
    </>
  );
}
