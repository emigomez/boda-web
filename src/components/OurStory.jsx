import { useRef, useState } from "react";

const storyImages = import.meta.glob("../../data/public/nosotros/*.{jpg,jpeg,png,webp,avif}", {
  eager: true,
  query: "?url",
  import: "default"
});

const photos = Object.entries(storyImages)
  .sort(([first], [second]) => first.localeCompare(second))
  .map(([path, src]) => {
    const filename = path.split("/").pop().replace(/\.[^.]+$/, "");
    const title = filename.replace(/^nosotros[-_]?/i, "").replace(/[-_]+/g, " ");

    return {
      src,
      alt: `Foto de ${title}`,
      caption: title.charAt(0).toUpperCase() + title.slice(1)
    };
  });

export function OurStory() {
  const carouselPhotos = photos.length > 1 ? [...photos, ...photos, ...photos] : photos;
  const [activePhoto, setActivePhoto] = useState(photos.length > 1 ? photos.length : 0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [transitionDuration, setTransitionDuration] = useState(.75);
  const dragRef = useRef({ startX: 0, lastX: 0, lastTime: 0, velocity: 0 });

  const handlePointerDown = (event) => {
    dragRef.current = { startX: event.clientX, lastX: event.clientX, lastTime: performance.now(), velocity: 0 };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;

    const now = performance.now();
    const elapsed = Math.max(now - dragRef.current.lastTime, 1);
    dragRef.current.velocity = (event.clientX - dragRef.current.lastX) / elapsed;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastTime = now;
    setDragOffset(event.clientX - dragRef.current.startX);
  };

  const finishDrag = (event) => {
    if (!isDragging) return;

    const distance = event.clientX - dragRef.current.startX;
    const speed = Math.abs(dragRef.current.velocity);
    const threshold = Math.max(35, Math.min(110, 85 - speed * 120));
    const direction = distance < -threshold ? 1 : distance > threshold ? -1 : 0;
    const steps = speed > .9 || Math.abs(distance) > 260 ? 2 : 1;
    const nextPhoto = Math.max(0, Math.min(carouselPhotos.length - 1, activePhoto + direction * steps));

    setTransitionDuration(Math.max(.28, Math.min(.8, .68 - speed * .3)));
    setActivePhoto(nextPhoto);
    setDragOffset(0);
    setIsDragging(false);
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  const handleCarouselTransitionEnd = () => {
    if (photos.length < 2) return;

    if (activePhoto < photos.length || activePhoto >= photos.length * 2) {
      const realPhoto = activePhoto < photos.length ? activePhoto + photos.length : activePhoto - photos.length;
      setTransitionDuration(0);
      setActivePhoto(realPhoto);
      window.requestAnimationFrame(() => setTransitionDuration(.75));
    }
  };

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
        className={`story-carousel${isDragging ? " is-dragging" : ""}`}
        aria-label="Galería de nuestra historia"
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
      >
        <div className="story-carousel-track" onTransitionEnd={handleCarouselTransitionEnd} style={{ transform: `translate3d(calc(7% - ${activePhoto * 86}% - ${activePhoto * 12}px + ${dragOffset}px), 0, 0)`, transitionDuration: `${transitionDuration}s` }}>
          {carouselPhotos.map((photo, index) => (
            <figure className="story-slide" key={`${photo.src}-${index}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>

    </section>
  );
}
