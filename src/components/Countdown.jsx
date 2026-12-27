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

const calendarTitle = encodeURIComponent("Boda de Camila y Emilio");
const calendarDetails = encodeURIComponent("Ceremonia civil, cóctel, cena y fiesta en Finca Etxemendi. Confirma tu asistencia en https://emigomez.github.io/boda-web/");
const calendarLocation = encodeURIComponent("Finca Etxemendi, San Agustín de Guadalix, Madrid");
const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calendarTitle}&dates=20270703T170000Z/20270704T030000Z&details=${calendarDetails}&location=${calendarLocation}`;

function downloadIcs() {
  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Camila y Emilio//Boda//ES",
    "BEGIN:VEVENT",
    "UID:boda-camila-emilio-20270703@emigomez.github.io",
    "DTSTAMP:20261227T000000Z",
    "DTSTART:20270703T170000Z",
    "DTEND:20270704T030000Z",
    "SUMMARY:Boda de Camila y Emilio",
    "LOCATION:Finca Etxemendi\, San Agustín de Guadalix\, Madrid",
    "DESCRIPTION:Ceremonia civil\, cóctel\, cena y fiesta. Confirma tu asistencia en https://emigomez.github.io/boda-web/",
    "END:VEVENT",
    "END:VCALENDAR"
  ].join("\r\n");
  const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "boda-camila-emilio.ics";
  link.click();
  URL.revokeObjectURL(url);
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
      <div className="calendar-actions">
        <a className="button" href={googleCalendarUrl} target="_blank" rel="noopener noreferrer">Añadir a Google Calendar</a>
        <button className="button" type="button" onClick={downloadIcs}>Descargar para Apple / Outlook</button>
      </div>
    </section>
  );
}