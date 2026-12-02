import { useState } from 'react';

const STAGES = [
  { key: 'Red & White', src: 'img/stage-red-white.jpg', alt: 'Bridal stage with mirrored lattice arches, crystal canopy and red and white roses' },
  { key: 'Pink Floral', src: 'img/stage-pink-floral.jpg', alt: 'Bridal stage with pink and white floral frame and gold carved sofas' },
  { key: 'Lattice Arches', src: 'img/bridal-stage.jpg', alt: 'Bridal stage with white lattice arches and pink and white floral towers' }
];

export default function Stage() {
  const [i, setI] = useState(0);
  return (
    <section className="stagefeat" aria-label="The bridal stage">
      {STAGES.map((s, k) => (
        <div key={s.src} className={`sbg${k === i ? ' on' : ''}`} style={{ backgroundImage: `url(${s.src})` }} />
      ))}
      <div className="wrap stagein">
        <div className="stageimg rv">
          {STAGES.map((s, k) => (
            <img key={s.src} src={s.src} alt={s.alt} loading="lazy" className={k === i ? 'on' : ''} />
          ))}
          <div className="stagetabs" role="tablist" aria-label="Stage designs">
            {STAGES.map((s, k) => (
              <button key={s.key} role="tab" aria-selected={k === i} className={k === i ? 'on' : ''} onClick={() => setI(k)}>{s.key}</button>
            ))}
          </div>
        </div>
        <div className="stagetx">
          <p className="kick rv">The Bridal Stage</p>
          <h2 className="rv d1">A stage worthy of the couple</h2>
          <p className="lead rv d2">
            Mirrored lattice arches, walls of fresh roses, crystal canopies and a black-marble mirror aisle that
            reflects every light. Our stage team styles the colours, flowers and lighting to your theme — so the
            couple's entrance is the moment everyone remembers.
          </p>
          <ul className="ticks rv d3">
            <li>Custom floral themes &amp; colours</li>
            <li>Mirror aisle &amp; floral walkway</li>
            <li>Spot lighting for the entry</li>
            <li>Photo-ready from every angle</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
