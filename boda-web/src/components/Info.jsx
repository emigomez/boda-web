import { wedding } from "../data/weddingData";
import { BusFront, Car, Hotel, Shirt } from "lucide-react";

const infoIcons = {
  parking: Car,
  autobus: BusFront,
  alojamiento: Hotel,
  dresscode: Shirt
};

export function Info() {
  return (
    <section id="info" className="info section">
      <p className="eyebrow">Detalles prácticos</p>
      <div className="info-grid">
        {wedding.info.map((item) => (
          <article id={item.id} key={item.title}>
            {(() => {
              const Icon = infoIcons[item.id];
              return <Icon className="info-icon" strokeWidth={1.4} aria-hidden="true" />;
            })()}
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