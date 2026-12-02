import { lazy, Suspense, useCallback, useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Ring3D from './components/Ring3D';
import Stage from './components/Stage';
import Occasions from './components/Occasions';
import Walkthrough from './components/Walkthrough';
import Reels from './components/Reels';
import Gallery from './components/Gallery';
import Menu from './components/Menu';
import Quote from './components/Quote';
import Services from './components/Services';
import Location from './components/Location';
import Booking from './components/Booking';
import Footer from './components/Footer';
import Floating from './components/Floating';
import Lightbox from './components/Lightbox';
import useReveal from './hooks/useReveal';

// The panorama loads three.js separately so the first screen appears faster
const Tour3D = lazy(() => import('./components/Tour3D'));

export default function App() {
  const [ready, setReady] = useState(false);
  const [picked, setPicked] = useState(() => new Set());
  const [menuIndex, setMenuIndex] = useState(0);
  const [box, setBox] = useState(null);
  useReveal();

  const onReady = useCallback(() => setReady(true), []);
  const toggle = (name) =>
    setPicked((prev) => {
      const next = new Set(prev);
      next.has(name) ? next.delete(name) : next.add(name);
      return next;
    });
  const chooseMenu = (i) => {
    setMenuIndex(i);
    document.getElementById('book').scrollIntoView({ behavior: 'smooth' });
  };
  const open = (items, i = 0) => setBox({ items, i });

  return (
    <>
      <Loader onDone={onReady} />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Ring3D />
        <Stage />
        <Occasions />
        <Walkthrough />
        <Reels onOpen={open} />
        <Suspense fallback={<section id="tour" className="band tour" style={{ minHeight: '80vh' }} />}>
          <Tour3D />
        </Suspense>
        <Gallery onOpen={open} />
        <Menu picked={picked} onToggle={toggle} onChooseMenu={chooseMenu}
          onOpenCard={() => open([{ type: 'img', src: 'img/menu-card.jpg', alt: 'Mervi Event Complex official menu card', cap: 'Official menu card' }])} />
        <Quote />
        <Services />
        <Location />
        <Booking picked={picked} menuIndex={menuIndex} setMenuIndex={setMenuIndex} />
      </main>
      <Footer />
      <Floating />
      <Lightbox box={box} setBox={setBox} />
    </>
  );
}
