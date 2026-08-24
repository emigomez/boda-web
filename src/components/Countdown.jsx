import { useEffect, useState } from "react";
import { wedding } from "../data/weddingData";

function remaining() {
  const diff = Math.max(0, new Date(wedding.dateISO).getTime() - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff / 3600000) % 24),
    minutes: Math.floor((diff / 60000) % 60),
    seconds: Math.floor((diff / 1000) % 60)
  };
}

export function Countdown() {
  const [time, setTime] = useState(remaining());

  useEffect(() => {
    const id = setInterval(() => setTime(remaining()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="countdown" className="countdown section">
      <div className="countdown-grid">
        {Object.entries(time).map(([label, value]) => (
          <div key={label}>
            <strong>{String(value).padStart(2, "0")}</strong>
            <span>{label === "days" ? "días" : label === "hours" ? "horas" : label === "minutes" ? "minutos" : "segundos"}</span>
          </div>
        ))}
      </div>
    </section>
  );
}