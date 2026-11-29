import { useState } from 'react';
import { ADDITIONAL, CONTACT, MENUS, SERVICES, SPECIALS } from '../data/content';

function Check({ name, picked, onToggle, tag }) {
  return (
    <label className="chk">
      <input type="checkbox" checked={picked.has(name)} onChange={() => onToggle(name)} />
      <span>{name}</span>
      {tag && <em>{tag}</em>}
    </label>
  );
}

export default function Menu({ picked, onToggle, onChooseMenu, onOpenCard }) {
  const [tab, setTab] = useState(0);
  const m = MENUS[tab];
  return (
    <section id="menu" className="band menu">
      <div className="wrap">
        <div className="menuhead">
          <div>
            <p className="kick rv">Catering</p>
            <h2 className="rv d1">Our Menu</h2>
            <p className="lead rv d2">Choose a set menu, add special items per person, and send your selection straight to our hall manager.</p>
          </div>
          <button className="cardlink rv d2" onClick={onOpenCard}>
            <img src="img/menu-card.jpg" alt="" />
            <span>View the original<br />menu card</span>
          </button>
        </div>

        <div className="tabs" role="tablist">
          {MENUS.map((x, i) => (
            <button key={x.id} role="tab" aria-selected={tab === i} className={tab === i ? 'on' : ''} onClick={() => setTab(i)}>
              {x.id}{i === 3 ? ' · Mehndi' : ''}
            </button>
          ))}
        </div>

        <div className="mpanel" key={tab}>
          <div>
            <p className="mtag">{m.id}</p>
            <h3>{m.tag}</h3>
            <p className="lead">{m.note}</p>
            <div className="price">
              <b>Price per head:</b> please contact the hall manager for current rates —{' '}
              <a href={`tel:${CONTACT.managerTel}`}>{CONTACT.managerDisplay}</a>
            </div>
            <button className="btn solid mpick" onClick={() => onChooseMenu(tab)}>Choose {m.id} →</button>
          </div>
          <ul className="dishes">
            {m.items.map((d) => <li key={d}>{d}</li>)}
          </ul>
        </div>

        <div className="cols2">
          <div className="box rv">
            <h3>Additional Package</h3>
            <p className="note">Traditional favourites to add to any menu</p>
            {ADDITIONAL.map((n) => <Check key={n} name={n} picked={picked} onToggle={onToggle} />)}
          </div>
          <div className="box rv d1">
            <h3>Other Services</h3>
            <p className="note">Make the evening complete</p>
            {SERVICES.map((s) => <Check key={s.t} name={s.t} picked={picked} onToggle={onToggle} />)}
          </div>
        </div>

        <h3 className="sphead rv">Special Items <span>— priced per person</span></h3>
        <div className="cols3">
          {SPECIALS.map((g, i) => (
            <div className={`box rv d${i}`} key={g.title}>
              <h3>{g.title}</h3>
              <p className="note">{g.note}</p>
              {g.items.map((n) => <Check key={n} name={n} picked={picked} onToggle={onToggle} tag="per person" />)}
            </div>
          ))}
        </div>

        <div className={`tray${picked.size ? ' show' : ''}`}>
          <p><b>{picked.size}</b> item(s) selected for your event</p>
          <a className="btn solid" href="#book">Continue to booking →</a>
        </div>
      </div>
    </section>
  );
}
