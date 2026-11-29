const WORDS = ['Weddings', 'Mehndi', 'Baraat', 'Walima', 'Special Events', 'Elegant Hall', 'Premium Services', 'Professional Management'];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="marq" aria-hidden="true">
      <div>
        {row.map((w, i) => (
          <span key={i}>{w}<i>✦</i></span>
        ))}
      </div>
    </div>
  );
}
