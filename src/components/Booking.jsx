import { useState } from 'react';
import { CONTACT, EVENTS, MENUS } from '../data/content';
import { PhoneIcon, WhatsAppIcon } from './Icons';

const MENU_OPTIONS = [...MENUS.map((m) => `${m.id} — ${m.tag}`), 'Need advice'];
const today = new Date().toISOString().slice(0, 10);

export default function Booking({ picked, menuIndex, setMenuIndex }) {
  const [f, setF] = useState({ name: '', phone: '', event: 'Wedding', date: '', time: 'Dinner', guests: '200 – 400', notes: '' });
  const [err, setErr] = useState('');
  const [preview, setPreview] = useState('');
  const [copied, setCopied] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const validate = () => {
    const miss = [];
    if (!f.name.trim()) miss.push('name');
    if (f.phone.replace(/\D/g, '').length < 10) miss.push('a valid phone number');
    if (!f.date) miss.push('event date');
    setErr(miss.length ? `Please add your ${miss.join(', ')}.` : '');
    return !miss.length;
  };

  const message = () => {
    const d = new Date(`${f.date}T00:00`).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' });
    const lines = [
      'Assalam-o-Alaikum, Mervi Event Complex!',
      'I would like to enquire about a booking.',
      '',
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Event: ${f.event}`,
      `Date: ${d} (${f.time})`,
      `Guests: ${f.guests}`,
      `Menu: ${MENU_OPTIONS[menuIndex]}`
    ];
    if (picked.size) lines.push(`Extras: ${[...picked].join(', ')}`);
    if (f.notes.trim()) lines.push(`Notes: ${f.notes.trim()}`);
    lines.push('', 'Please confirm availability and rates. Thank you!');
    return lines.join('\n');
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    const msg = message();
    setPreview(msg);
    window.open(`https://wa.me/${CONTACT.managerWhatsApp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  const copy = async () => {
    if (!validate()) return;
    const msg = message();
    setPreview(msg);
    try { await navigator.clipboard.writeText(msg); setCopied(true); setTimeout(() => setCopied(false), 2500); } catch { /* preview shown instead */ }
  };

  return (
    <section id="book" className="band book">
      <div className="wrap bk">
        <div>
          <p className="kick rv">Book your date</p>
          <h2 className="rv d1">Talk to our hall manager</h2>
          <p className="lead rv d2">Fill in a few details and send them on WhatsApp in one tap — or simply call. We'll confirm availability, menu and pricing for your date.</p>
          <div className="mgr rv d3">
            <div className="mgrtop">
              <div className="avatar">M</div>
              <div><h3>Hall Manager</h3><p>Bookings, hall visits &amp; menu queries</p></div>
            </div>
            <a className="phoneline" href={`tel:${CONTACT.managerTel}`}>
              <span><small>Hall Manager · Call &amp; WhatsApp</small><b>{CONTACT.managerDisplay}</b></span>
              <i><PhoneIcon /> Call</i>
            </a>
            <a className="phoneline" href={`tel:${CONTACT.officeTel}`}>
              <span><small>Hall Office</small><b>{CONTACT.officeDisplay}</b></span>
              <i><PhoneIcon /> Call</i>
            </a>
            <div className="socials">
              <a className="btn solid" href={`https://wa.me/${CONTACT.managerWhatsApp}`} target="_blank" rel="noopener noreferrer"><WhatsAppIcon /> WhatsApp the Manager</a>
              <a className="btn" href={CONTACT.tiktok} target="_blank" rel="noopener noreferrer">TikTok {CONTACT.tiktokHandle}</a>
            </div>
          </div>
        </div>

        <form className="rv d1" onSubmit={submit} noValidate>
          <div className="formhead full"><b>Booking enquiry</b><span>Takes less than a minute</span></div>
          <div className="f"><label htmlFor="fn">Your name *</label><input id="fn" autoComplete="name" placeholder="e.g. Ahmed Khan" value={f.name} onChange={set('name')} /></div>
          <div className="f"><label htmlFor="fp">Phone number *</label><input id="fp" type="tel" inputMode="tel" autoComplete="tel" placeholder="03xx-xxxxxxx" value={f.phone} onChange={set('phone')} /></div>
          <div className="f full">
            <span className="flabel">Event type</span>
            <div className="seg" role="radiogroup" aria-label="Event type">
              {EVENTS.map((ev) => (
                <label key={ev}>
                  <input type="radio" name="ev" value={ev} checked={f.event === ev} onChange={set('event')} />
                  <span>{ev}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="f"><label htmlFor="fd">Event date *</label><input id="fd" type="date" min={today} value={f.date} onChange={set('date')} /></div>
          <div className="f"><label htmlFor="fs">Time</label>
            <select id="fs" value={f.time} onChange={set('time')}><option>Lunch</option><option>Dinner</option><option>Not sure yet</option></select></div>
          <div className="f"><label htmlFor="fg">Number of guests</label>
            <select id="fg" value={f.guests} onChange={set('guests')}>
              {['Up to 200', '200 – 400', '400 – 600', '600 – 800', '800+'].map((g) => <option key={g}>{g}</option>)}
            </select></div>
          <div className="f"><label htmlFor="fm">Preferred menu</label>
            <select id="fm" value={menuIndex} onChange={(e) => setMenuIndex(+e.target.value)}>
              {MENU_OPTIONS.map((o, i) => <option key={o} value={i}>{o}</option>)}
            </select></div>
          <p className="extras">
            Special items &amp; services: <b>{picked.size ? [...picked].join(', ') : 'none selected'}</b>{' '}
            — <a href="#menu">{picked.size ? 'edit' : 'pick from the menu'}</a>
          </p>
          <div className="f full"><label htmlFor="fx">Anything else?</label>
            <textarea id="fx" placeholder="Stage colours, theme, timing, questions…" value={f.notes} onChange={set('notes')} /></div>
          <p className="err" role="alert">{err}</p>
          <div className="sendrow">
            <button className="btn solid" type="submit"><WhatsAppIcon /> Send on WhatsApp</button>
            <button className="btn" type="button" onClick={copy}>{copied ? 'Copied ✓' : 'Copy details'}</button>
          </div>
          {preview && <div className="preview">{preview}</div>}
        </form>
      </div>
    </section>
  );
}
