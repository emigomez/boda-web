export function Hero() {
  const scrollToContent = () => document.querySelector("#countdown")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="top" className="hero">
      <h1 className="sr-only">Camila y Emilio — 3 de julio de 2027</h1>
      <img className="hero-image" src={`${import.meta.env.BASE_URL}portada.webp`} alt="" fetchPriority="high" decoding="async" />
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <span key={index} />)}
      </div>
      <div className="hero-content">
        <a className="button hero-button" href="#rsvp">CONFIRMAR ASISTENCIA</a>
        <button className="scroll-cue" onClick={scrollToContent} aria-label="Bajar">⌄</button>
      </div>
    </section>
  );
}