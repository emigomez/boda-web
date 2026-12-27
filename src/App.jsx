import { useEffect } from "react";
import { Hero } from "./components/Hero";
import { Countdown } from "./components/Countdown";
import { Gift } from "./components/Gift";
import { OurStory } from "./components/OurStory";
import { Venue } from "./components/Venue";
import { Timeline } from "./components/Timeline";
import { Info } from "./components/Info";
import { RSVP } from "./components/RSVP";
import { Footer } from "./components/Footer";
import { MusicPlayer } from "./components/MusicPlayer";

export default function App() {
  useEffect(() => {
    const revealTargets = document.querySelectorAll(".section, .story-photo, .timeline-image");
    if (!("IntersectionObserver" in window)) return undefined;

    let hasRevealedTarget = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          hasRevealedTarget = true;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    document.documentElement.classList.add("has-scroll-reveal");
    revealTargets.forEach((target) => observer.observe(target));
    const fallback = window.setTimeout(() => {
      if (!hasRevealedTarget) revealTargets.forEach((target) => target.classList.add("is-visible"));
    }, 1000);

    return () => {
      window.clearTimeout(fallback);
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);

  return (
    <>
      <nav className="site-nav" aria-label="Navegación principal">
        <a href="#top" className="site-nav-mark" aria-label="Volver al inicio">C <span>♥</span> E</a>
        <div className="site-nav-links">
          <a href="#nosotros">Nosotros</a>
          <a href="#venue">Lugar</a>
          <a href="#info">Info</a>
          <a href="#gift">Regalo</a>
          <a href="#rsvp">Confirmar</a>
          <MusicPlayer />
        </div>
      </nav>
      <Hero />
      <Countdown />
      <div className="line-art section-divider" aria-hidden="true">✦</div>
      <OurStory />
      <div className="line-art section-divider" aria-hidden="true">✦</div>
      <Venue />
      <div className="line-art section-divider" aria-hidden="true">✦</div>
      <Timeline />
      <div className="line-art section-divider" aria-hidden="true">✦</div>
      <Info />
      <Gift />
      <div className="line-art section-divider" aria-hidden="true">✦</div>
      <RSVP />
      <Footer />
    </>
  );
}