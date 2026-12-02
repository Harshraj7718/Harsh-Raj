import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger, reducedMotion } from './gsap.js';

import Preloader from './components/Preloader.jsx';
import Cursor from './components/Cursor.jsx';
import TopBar from './components/TopBar.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Notes from './components/Notes.jsx';
import Person from './components/Person.jsx';
import Quote from './components/Quote.jsx';
import Unfair from './components/Unfair.jsx';
import Experience from './components/Experience.jsx';
import Work from './components/Work.jsx';
import Faq from './components/Faq.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  const [ready, setReady] = useState(false);

  // Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger stays in sync
  useEffect(() => {
    if (reducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1 });
    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);
    const raf = (t) => lenis.raf(t * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);
    lenis.stop();
    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.__lenis?.start();
    // fonts/images may shift layout after the loader — recompute triggers
    const refresh = () => ScrollTrigger.refresh();
    const id = setTimeout(refresh, 300);
    document.fonts?.ready.then(refresh);
    window.addEventListener('load', refresh);
    if (import.meta.env.DEV) window.ScrollTrigger = ScrollTrigger;
    return () => { clearTimeout(id); window.removeEventListener('load', refresh); };
  }, [ready]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <Preloader onDone={() => setReady(true)} />
      <Cursor />
      <TopBar />
      <Header />
      <main id="top">
        <Hero ready={ready} />
        <Quote />
        <Person />
        <Work />
        <Experience />
        <Faq />
        <Unfair />
        <Notes />
      </main>
      <Footer />
    </>
  );
}
