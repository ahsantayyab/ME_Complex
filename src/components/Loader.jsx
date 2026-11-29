import { useEffect, useState } from 'react';

export default function Loader({ onDone }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => {
      setOpen(true);
      onDone();
    }, 1100);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div className={`curtain${open ? ' open' : ''}`} aria-hidden="true">
      <div className="mono"><span>M</span></div>
      <p>Mervi Event Complex · Talagang</p>
    </div>
  );
}
