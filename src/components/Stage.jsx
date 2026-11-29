export default function Stage() {
  return (
    <section className="stagefeat" aria-label="The bridal stage">
      <div className="sbg" style={{ backgroundImage: 'url(img/bridal-stage.jpg)' }} />
      <div className="wrap stagein">
        <figure className="stageimg rv">
          <img src="img/bridal-stage.jpg" alt="Mervi bridal stage with white lattice arches, royal sofa and pink and white floral towers" loading="lazy" />
        </figure>
        <div className="stagetx">
          <p className="kick rv">The Bridal Stage</p>
          <h2 className="rv d1">A stage worthy of the couple</h2>
          <p className="lead rv d2">
            White lattice arches, a royal gold sofa, cascading roses and a mirror-black aisle that reflects every light.
            Our stage team styles the colours, flowers and lighting to match your theme — so the couple's entrance is
            the moment everyone remembers.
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
