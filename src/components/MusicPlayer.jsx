import { useEffect, useRef, useState } from "react";

const audioPath = `${import.meta.env.BASE_URL}hare-lo-que-pueda.mp3`;

export function MusicPlayer() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  // Solo autoarrancamos hasta la primera vez que suena. Si la persona
  // pausa a propósito, ningún toque posterior vuelve a encenderla.
  const autoStartRef = useRef(true);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return undefined;

    const handlePlay = () => {
      autoStartRef.current = false;
      setIsPlaying(true);
    };
    const handlePause = () => setIsPlaying(false);
    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);

    const startOnInteraction = () => {
      if (autoStartRef.current && audio.paused) audio.play().catch(() => {});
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
    autoStartRef.current = false;
    if (audio.paused) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  };

  return (
    <span className="music-nav">
      <audio ref={audioRef} src={audioPath} preload="auto" autoPlay loop />
      <button
        type="button"
        className="music-nav-button"
        onClick={toggleMusic}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? "Pausar música" : "Reproducir música"}
        title={isPlaying ? "Pausar música" : "Reproducir música"}
      >
        {isPlaying ? (
          <svg className="music-svg" viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="2" width="3.5" height="12" fill="currentColor" /><rect x="9.5" y="2" width="3.5" height="12" fill="currentColor" /></svg>
        ) : (
          <svg className="music-svg" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2 L13 8 L4 14 Z" fill="currentColor" /></svg>
        )}
        <span className="music-nav-label">Música</span>
      </button>
    </span>
  );
}
