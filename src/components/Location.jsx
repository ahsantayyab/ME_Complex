import { CONTACT } from '../data/content';
import { PinIcon } from './Icons';

export default function Location() {
  return (
    <section id="location" className="band locband">
      <div className="wrap loc">
        <div className="info">
          <p className="kick rv">Find us</p>
          <h2 className="rv d1">Visit the venue</h2>
          <dl className="rv d2">
            <div><dt>ADDRESS</dt><dd>{CONTACT.address[0]},<br />{CONTACT.address[1]}</dd></div>
            <div>
              <dt>HALL MANAGER</dt>
              <dd><a href={`tel:${CONTACT.managerTel}`}>{CONTACT.managerDisplay}</a></dd>
            </div>
            <div>
              <dt>HALL OFFICE</dt>
              <dd><a href={`tel:${CONTACT.officeTel}`}>{CONTACT.officeDisplay}</a></dd>
            </div>
          </dl>
          <div className="hbtns rv d3">
            <a className="btn solid" href={CONTACT.mapsLink} target="_blank" rel="noopener noreferrer"><PinIcon /> Get Directions</a>
            <a className="btn" href="#book">Plan a visit</a>
          </div>
        </div>
        <div className="map rv d1">
          <div className="fb">Loading map…<br />If it doesn't appear, use “Get Directions”.</div>
          <iframe title="Mervi Event Complex on Google Maps" src={CONTACT.mapEmbed} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </div>
    </section>
  );
}
