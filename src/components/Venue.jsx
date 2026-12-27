import { wedding } from "../data/weddingData";

export function Venue() {
  return (
    <section id="venue" className="venue section">
      <p className="eyebrow">El lugar</p>
      <h2>{wedding.venue.name}</h2>
      <img loading="lazy" decoding="async" className="venue-image" src={`${import.meta.env.BASE_URL}etxemendi.webp`} alt="Finca Etxemendi, lugar de celebración" />
      <p className="venue-place">⌖ {wedding.venue.place}</p>
      <a className="button" href={wedding.venue.mapsUrl} target="_blank" rel="noopener noreferrer">¿CÓMO LLEGAR?</a>
      <p className="venue-note">{wedding.venue.address}</p>
      <p className="venue-description">{wedding.venue.note}</p>
      <p className="venue-nature">{wedding.venue.natureNote}</p>
    </section>
  );
}