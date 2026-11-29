import { useEffect } from 'react';

export default function Lightbox({ img, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);
  if (!img) return null;
  return (
    <div className="lb" role="dialog" aria-label="Image viewer" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button onClick={onClose} aria-label="Close">×</button>
      <img src={img.src} alt={img.alt} />
    </div>
  );
}
