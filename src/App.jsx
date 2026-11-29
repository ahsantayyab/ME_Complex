import { lazy, Suspense, useCallback, useState } from 'react';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import About from './components/About';
import Stage from './components/Stage';
import Occasions from './components/Occasions';
import Walkthrough from './components/Walkthrough';
// The 3D tour loads three.js separately so the first screen appears faster
const Tour3D = lazy(() => import('./components/Tour3D'));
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

export default function App() {
  const [ready, setReady] = useState(false);
  const [picked, setPicked] = useState(() => new Set());
  const [menuIndex, setMenuIndex] = useState(0);
  const [lb, setLb] = useState(null);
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
  const openImg = (src, alt) => setLb({ src, alt });

  return (
    <>
      <Loader onDone={onReady} />
      <Navbar />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <Stage />
        <Occasions />
        <Walkthrough />
        <Suspense fallback={<section id="tour" className="band tour" style={{ minHeight: '80vh' }} />}>
          <Tour3D />
        </Suspense>
        <Gallery onOpen={openImg} />
        <Menu picked={picked} onToggle={toggle} onChooseMenu={chooseMenu}
          onOpenCard={() => openImg('img/menu-card.jpg', 'Mervi Event Complex official menu card')} />
        <Quote />
        <Services />
        <Location />
        <Booking picked={picked} menuIndex={menuIndex} setMenuIndex={setMenuIndex} />
      </main>
      <Footer />
      <Floating />
      <Lightbox img={lb} onClose={() => setLb(null)} />
    </>
  );
}
