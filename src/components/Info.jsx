import { wedding } from "../data/weddingData";

const infoIllustrations = {
  parking: `${import.meta.env.BASE_URL}images/emoticonos%20amarillo%20parking.png`,
  autobus: `${import.meta.env.BASE_URL}images/emoticonos%20amarillo%20bus.png`,
  alojamiento: `${import.meta.env.BASE_URL}images/emoticonos%20amarillo%20chiscon.png`,
  dresscode: `${import.meta.env.BASE_URL}images/emoticonos%20amarillo%20traje.png`
};

export function Info() {
  return (
    <section id="info" className="info section">
      <p className="eyebrow">Detalles prácticos</p>
      <div className="info-grid">
        {wedding.info.map((item) => (
          <article id={item.id} key={item.title}>
            <img className="info-illustration" src={infoIllustrations[item.id]} alt="" aria-hidden="true" />
            <h3>{item.title}</h3>
            <p>{item.text}</p>
            {item.stops && (
              <ul className="info-stops">
                {item.stops.map((stop) => <li key={stop}>{stop}</li>)}
              </ul>
            )}
            {item.detail && <small>{item.detail}</small>}
            {item.link && item.link.startsWith("#") && <a href={item.link}>Ver detalles</a>}
            {item.link && item.link.startsWith("http") && <a href={item.link} target="_blank" rel="noreferrer">Visitar web</a>}
          </article>
        ))}
      </div>
    </section>
  );
}