export function Timeline() {
  return (
    <section id="timeline" className="timeline section">
      <p className="eyebrow">La programación</p>
      <h2>El gran día</h2>
      <img loading="lazy" decoding="async" className="timeline-image" src={`${import.meta.env.BASE_URL}timeline.webp`} alt="Programa ilustrado del día: ceremonia en el bosque, cóctel en el patio principal, banquete en el comedor y fiesta en la pérgola" />
    <p className="timeline-note">Las horas son aproximadas; os informaremos de los horarios definitivos más adelante.</p>
    </section>
  );
}