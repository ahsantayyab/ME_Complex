import { SERVICES, STEPS } from '../data/content';

export default function Services() {
  return (
    <section id="services" className="band">
      <div className="wrap">
        <p className="kick rv">Premium services</p>
        <h2 className="rv d1">Everything your event needs, under one roof</h2>
        <div className="svc">
          {SERVICES.map((s, i) => (
            <div key={s.t} className={`rv d${i % 4}`}>
              <svg viewBox="0 0 24 24"><path d={s.icon} /></svg>
              <b>{s.t}</b>
              <span>{s.d}</span>
            </div>
          ))}
        </div>

        <div className="steps">
          <div>
            <p className="kick rv">How booking works</p>
            <h2 className="rv d1">Three simple steps</h2>
          </div>
          <ol>
            {STEPS.map((s, i) => (
              <li key={s.t} className={`rv d${i}`}>
                <span className="sn">{i + 1}</span>
                <div><b>{s.t}</b><p>{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
