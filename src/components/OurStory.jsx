import { useEffect, useRef, useState } from "react";

const storyImages = import.meta.glob("../../data/gallery/*.webp", {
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
      alt: "Camila y Emilio",
      caption: title.charAt(0).toUpperCase() + title.slice(1)
    };
  });

export function OurStory() {
  const carouselPhotos = photos.length > 1 ? [...photos, ...photos, ...photos] : photos;
  const [activePhoto, setActivePhoto] = useState(0);
  const carouselRef = useRef(null);
  const cycleWidthRef = useRef(0);
  const isAdjustingRef = useRef(false);
  const dragRef = useRef(null);

  const handlePointerDown = (event) => {
    if (!event.isPrimary || event.button > 0) return;

    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startScrollLeft: carouselRef.current.scrollLeft,
      isDragging: false
    };
    carouselRef.current.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event) => {
    const drag = dragRef.current;
    const carousel = carouselRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !carousel) return;

    const distance = event.clientX - drag.startX;
    if (!drag.isDragging && Math.abs(distance) < 8) return;

    drag.isDragging = true;
    event.preventDefault();
    carousel.scrollLeft = drag.startScrollLeft - distance;
  };

  const handlePointerUp = (event) => {
    const drag = dragRef.current;
    const carousel = carouselRef.current;
    if (!drag || drag.pointerId !== event.pointerId || !carousel) return;

    if (drag.isDragging) {
      const slides = carousel.querySelectorAll(".story-slide");
      const closestSlide = [...slides].reduce((closest, slide) => (
        Math.abs(slide.offsetLeft - carousel.scrollLeft) < Math.abs(closest.offsetLeft - carousel.scrollLeft)
          ? slide
          : closest
      ), slides[0]);
      closestSlide?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }

    carousel.releasePointerCapture(event.pointerId);
    dragRef.current = null;
  };

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel || photos.length < 2) return undefined;

    const updateCycle = (preservePosition = false) => {
      const slides = carousel.querySelectorAll(".story-slide");
      if (slides.length < photos.length * 2) return;

      const slideWidth = carousel.clientWidth - (window.innerWidth < 760 ? 16 : 0);
      slides.forEach((slide) => {
        slide.style.flexBasis = `${slideWidth}px`;
      });

      const cycleWidth = slides[photos.length].offsetLeft - slides[0].offsetLeft;
      const previousCycle = cycleWidthRef.current;
      cycleWidthRef.current = cycleWidth;

      if (!preservePosition || !previousCycle) {
        carousel.style.scrollBehavior = "auto";
        carousel.scrollLeft = cycleWidth;
      } else {
        carousel.scrollLeft += cycleWidth - previousCycle;
      }
      requestAnimationFrame(() => {
        carousel.style.scrollBehavior = "";
      });
    };

    const handleScroll = () => {
      if (isAdjustingRef.current || !cycleWidthRef.current) return;

      const cycleWidth = cycleWidthRef.current;
      if (carousel.scrollLeft < cycleWidth * .5 || carousel.scrollLeft > cycleWidth * 2.5) {
        isAdjustingRef.current = true;
        carousel.style.scrollBehavior = "auto";
        carousel.scrollLeft += carousel.scrollLeft < cycleWidth * .5 ? cycleWidth : -cycleWidth;
        requestAnimationFrame(() => {
          carousel.style.scrollBehavior = "";
          isAdjustingRef.current = false;
        });
      }

      const slides = carousel.querySelectorAll(".story-slide");
      let closestIndex = 0;
      let closestDistance = Infinity;
      slides.forEach((slide, index) => {
        const distance = Math.abs(slide.offsetLeft - carousel.scrollLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });
      setActivePhoto(closestIndex % photos.length);
    };

    updateCycle();
    const observer = new ResizeObserver(() => updateCycle(true));
    observer.observe(carousel);
    carousel.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      carousel.removeEventListener("scroll", handleScroll);
    };
  }, []);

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
        aria-label="Galería de nuestra historia"
        ref={carouselRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div className="story-carousel-track">
          {carouselPhotos.map((photo, index) => (
            <figure className="story-slide" key={`${photo.src}-${index}`}>
              <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" draggable="false" />
            </figure>
          ))}
        </div>
      </div>
      {photos.length > 1 && (
        <div className="story-carousel-status" aria-live="polite">
          <span>{activePhoto + 1} / {photos.length}</span>
          <span className="story-carousel-progress" aria-hidden="true">
            <span style={{ width: `${((activePhoto + 1) / photos.length) * 100}%` }} />
          </span>
        </div>
      )}

    </section>
  );
}
