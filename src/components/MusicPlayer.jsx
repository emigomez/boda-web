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
        <span aria-hidden="true">{isPlaying ? "❚❚" : "▶"}</span>
        <span className="music-nav-label">Música</span>
      </button>
    </span>
  );
}
