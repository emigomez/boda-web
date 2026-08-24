export function Timeline() {
  return (
    <section id="timeline" className="timeline section">
      <p className="eyebrow">Programación</p>
      <h2>El gran día</h2>
      <img className="timeline-image" src={`${import.meta.env.BASE_URL}images/timeline.png`} alt="Programa ilustrado del día: ceremonia en el bosque, cóctel en el patio principal, banquete en el comedor y fiesta en la pérgola" />
    </section>
  );
}