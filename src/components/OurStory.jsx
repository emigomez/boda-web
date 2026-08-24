import { wedding } from "../data/weddingData";

export function OurStory() {
  return (
    <section id="nosotros" className="story section">
      <div className="story-heading">
        <p className="eyebrow">Nuestra historia</p>
        <h2>La vida que elegimos</h2>
        <p className="story-lead">Nos encanta viajar, conocer otras culturas y a la gente que las hace especiales. También disfrutamos de las actividades que nos sacan de la rutina, como el submarinismo, y de cualquier plan en el que podamos compartir el camino. Ahora queremos cerrar este capítulo de nuestro amor con una boda y celebrarlo con vosotros.</p>
      </div>

      <div className="story-timeline">
        {wedding.story.milestones.map((milestone, index) => (
          <article className="story-milestone" key={milestone.title}>
            <span className="story-year">{milestone.year}</span>
            <div>
              <h3>{milestone.title}</h3>
              <p>{milestone.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="story-gallery">
        {wedding.story.photos.map((photo, index) => (
          <figure className={`story-photo story-photo-${index + 1}`} key={photo.src}>
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>

    </section>
  );
}
