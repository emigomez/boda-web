import { wedding } from "../data/weddingData";

export function Hero() {
  const scrollToContent = () => document.querySelector("#countdown")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="top" className="hero">
      <div className="hero-brand">C <span>♥</span> E</div>
      <img className="hero-landscape" src="/images/etxemendi-portada.png" alt="" aria-hidden="true" />
      <div className="hero-content">
        <h1><strong>{wedding.bride}</strong><br /><span>&</span><br /><em>{wedding.groom}</em></h1>
        <p className="date">{wedding.displayDate}</p>
        <p className="hero-intro">{wedding.intro}</p>
        <a className="button hero-button" href="#rsvp">CONFIRMAR ASISTENCIA</a>
        <button className="scroll-cue" onClick={scrollToContent} aria-label="Bajar">⌄</button>
      </div>
    </section>
  );
}