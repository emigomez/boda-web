import { useRef, useState } from "react";

const storyImages = import.meta.glob("../../data/gallery/*.webp", {
  eager: true,
  query: "?url",
  import: "default"
});

const photos = Object.entries(storyImages)
  .sort(([first], [second]) => first.localeCompare(second))
  .map(([, src]) => ({ src, alt: "Camila y Emilio" }));

export function OurStory() {
  const [activePhoto, setActivePhoto] = useState(0);
  const carouselRef = useRef(null);

  // Carrusel nativo: deslizar con el dedo o la rueda, sin arrastre manual.
  function handleScroll() {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const slide = carousel.querySelector(".story-slide");
    if (!slide) return;
    const step = slide.offsetWidth + 12;
    const index = Math.round(carousel.scrollLeft / step);
    setActivePhoto(Math.min(Math.max(index, 0), photos.length - 1));
  }

  function goTo(index) {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const slide = carousel.querySelector(".story-slide");
    if (!slide) return;
    const step = slide.offsetWidth + 12;
    const target = Math.min(Math.max(index, 0), photos.length - 1);
    carousel.scrollTo({ left: target * step, behavior: "smooth" });
  }

  return (
    <section id="nosotros" className="story section">
      <div className="story-heading">
        <p className="eyebrow">Nuestra historia</p>
        <h2>La vida que elegimos</h2>
        <div className="story-lead">
          <p>Hace siete años nuestros caminos se cruzaron y, meses después, una noche de Halloween, nuestra historia comenzó de verdad.</p>
          <p>Desde entonces hemos compartido un confinamiento entre videollamadas, viajes por medio mundo, muchas aventuras y un hogar que creció con Maki, Ekko y Kora… y en el que cada vez mandamos menos.</p>
          <p>Han sido años de risas, aprendizajes y algún que otro momento en el que la vida nos ha puesto a prueba, pero siempre caminando juntos.</p>
          <p>Y ahora llega nuestra aventura más bonita: celebrar nuestro amor con todos vosotros.</p>
        </div>
      </div>

      <div
        className="story-carousel"
        aria-label="Galería de nuestra historia. Desliza para ver más fotos."
        ref={carouselRef}
        onScroll={handleScroll}
      >
        <div className="story-carousel-track">
          {photos.map((photo) => (
            <figure className="story-slide" key={photo.src}>
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" draggable="false" />
            </figure>
          ))}
        </div>
      </div>
      {photos.length > 1 && (
        <div className="story-carousel-controls">
          <button type="button" onClick={() => goTo(activePhoto - 1)} disabled={activePhoto === 0} aria-label="Foto anterior">←</button>
          <span aria-live="polite">{activePhoto + 1} / {photos.length}</span>
          <button type="button" onClick={() => goTo(activePhoto + 1)} disabled={activePhoto === photos.length - 1} aria-label="Foto siguiente">→</button>
        </div>
      )}
    </section>
  );
}
