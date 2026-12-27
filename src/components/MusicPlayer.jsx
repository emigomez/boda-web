import { useEffect, useRef, useState } from "react";

const audioPath = `${import.meta.env.BASE_URL}hare-lo-que-pueda.mp3`;

export function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    // La música suena siempre: intento al entrar y, si el navegador lo
    // bloquea, arranca con el primer toque o tecla en cualquier sitio.
    const startOnInteraction = () => {
      if (audio.paused) audio.play().catch(() => {});
    };
    audio.play().catch(() => {});
    document.addEventListener("pointerdown", startOnInteraction);
    document.addEventListener("keydown", startOnInteraction);


    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      document.removeEventListener("pointerdown", startOnInteraction);
      document.removeEventListener("keydown", startOnInteraction);
    };
  }, []);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <div className="music-player">
      <audio ref={audioRef} src={audioPath} preload="auto" autoPlay loop />
      <button
        type="button"
        className="music-button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
        title={isPlaying ? "Pausar música" : "Reproducir música"}
      >
        {isPlaying ? (
          <span className="music-icon music-pause" aria-hidden="true">Ⅱ</span>
        ) : (
          <span className="music-icon" aria-hidden="true">♫</span>
        )}
        <span>{isPlaying ? "Pausar" : "Reproducir"}</span>
      </button>
      <span className="music-label">Nuestra canción</span>
    </div>
  );
}
