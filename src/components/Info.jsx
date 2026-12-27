import { wedding } from "../data/weddingData";

const infoIllustrations = {
  parking: `${import.meta.env.BASE_URL}emoticono-parking.webp`,
  autobus: `${import.meta.env.BASE_URL}emoticono-bus.webp`,
  alojamiento: `${import.meta.env.BASE_URL}emoticono-chiscon.webp`,
  dresscode: `${import.meta.env.BASE_URL}emoticono-traje.webp`
};

export function Info() {
  return (
    <section id="info" className="info section">
      <p className="eyebrow">Detalles prácticos</p>
      <h2>Todo lo que necesitas saber</h2>
      <div className="info-grid">
        {wedding.info.map((item) => (
          <article id={item.id} key={item.title}>
            <img loading="lazy" decoding="async" className="info-illustration" src={infoIllustrations[item.id]} alt="" aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {item.stops && (
              <ul className="info-stops">
                {item.stops.map((stop) => <li key={stop}>{stop}</li>)}
              </ul>
            )}
            {item.detail && <small>{item.detail}</small>}
            {item.detailStrong && <p className="info-strong"><strong>{item.detailStrong}</strong></p>}
            {item.link && item.link.startsWith("#") && <a href={item.link}>Ver detalles</a>}
            {item.link && item.link.startsWith("http") && <a href={item.link} target="_blank" rel="noopener noreferrer">Visitar web</a>}
          </article>
        ))}
      </div>
    </section>
  );
}