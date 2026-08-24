import { useState } from "react";
import { wedding } from "../data/weddingData";

const initial = {
  name: "", attendance: "", companion: "", adults: "", children: "",
  allergies: "", bus: "", song: "", message: ""
};

export function RSVP() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");

  function update(e) {
    setStatus("");
    const nextForm = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === "attendance" && e.target.value === "No") {
      nextForm.companion = "";
      nextForm.adults = "";
      nextForm.children = "";
      nextForm.allergies = "";
      nextForm.bus = "";
      nextForm.song = "";
    }
    if (e.target.name === "companion" && e.target.value === "No") {
      nextForm.adults = "";
      nextForm.children = "";
    }
    setForm(nextForm);
  }

  async function submit(e) {
    e.preventDefault();
    const missingFields = [];
    if (!form.name.trim()) missingFields.push("tu nombre y apellidos");
    if (!form.attendance) missingFields.push("si vienes o no");
    if (form.attendance === "Sí" && !form.companion) missingFields.push("si vienes con acompañante");
    if (form.attendance === "Sí" && form.companion === "Sí" && Number(form.adults || 0) + Number(form.children || 0) < 1) {
      missingFields.push("al menos un acompañante adulto o infantil");
    }
    if (form.attendance === "Sí" && !form.bus) missingFields.push("el autobús");

    if (missingFields.length > 0) {
      setStatus({ type: "error", message: `Falta completar: ${missingFields.join(", ")}.` });
      return;
    }

    try {
      if (wedding.formEndpoint) {
        const response = await fetch(wedding.formEndpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(form)
        });
        if (!response) throw new Error("No se pudo enviar");
      } else {
        const answers = JSON.parse(localStorage.getItem("camila-emilio-rsvp") || "[]");
        answers.push({ ...form, sentAt: new Date().toISOString() });
        localStorage.setItem("camila-emilio-rsvp", JSON.stringify(answers));
      }

      setStatus({ type: "success", message: "¡Respuesta recibida correctamente! Gracias por confirmarnos." });
      setForm(initial);
    } catch (error) {
      const reason = error instanceof Error && error.message
        ? ` Motivo: ${error.message}.`
        : " Revisa tu conexión a Internet.";
      setStatus({ type: "error", message: `No se ha podido enviar la respuesta. Inténtalo de nuevo.${reason}` });
    }
  }

  return (
    <section id="rsvp" className="rsvp section">
      <h2>Asistencia</h2>
      <form onSubmit={submit}>
        <label className="rsvp-field">
          <span>Nombre y apellidos *</span>
          <input name="name" value={form.name} onChange={update} placeholder="Escribe tu nombre y apellidos" aria-label="Nombre y apellidos" aria-required="true" />
        </label>
        <label className="rsvp-field">
          <span>Dinos si vienes *</span>
          <select name="attendance" value={form.attendance} onChange={update} aria-label="Asistencia" aria-required="true">
            <option value="">Selecciona una opción</option>
            <option value="Sí">Sí, asistiré</option>
            <option value="No">No podré asistir</option>
          </select>
        </label>
        {form.attendance !== "No" && (
          <>
            <label className="rsvp-field">
              <span>¿Vienes con acompañante? *</span>
              <select name="companion" value={form.companion} onChange={update} aria-label="Acompañante" aria-required="true">
                <option value="">Selecciona una opción</option>
                <option value="Sí">Sí</option>
                <option value="No">No</option>
              </select>
            </label>
            {form.companion === "Sí" && (
              <div className="rsvp-subfield">
                <label className="rsvp-field">
                  <span>Número de acompañantes adultos</span>
                  <input name="adults" type="number" min="0" inputMode="numeric" value={form.adults} onChange={update} placeholder="0" aria-label="Número de acompañantes adultos" />
                </label>
                <label className="rsvp-field">
                  <span>Número de niños con menú infantil</span>
                  <input name="children" type="number" min="0" inputMode="numeric" value={form.children} onChange={update} placeholder="0" aria-label="Número de niños con menú infantil" />
                </label>
              </div>
            )}
            <label className="rsvp-field">
              <span>Intolerancias o alergias de todos los asistentes</span>
              <input name="allergies" value={form.allergies} onChange={update} placeholder="Indícanos cuáles" aria-label="Intolerancias o alergias de todos los asistentes" />
            </label>
            <label className="rsvp-field">
              <span>Autobús *</span>
              <select name="bus" value={form.bus} onChange={update} aria-required="true">
                <option value="">Selecciona una opción</option>
                <option value="No">No</option>
                <option value="Si, desde Tres Cantos">Sí, desde Tres Cantos</option>
                <option value="Si, desde Colmenar Viejo">Sí, desde Colmenar Viejo</option>
              </select>
            </label>
            <label className="rsvp-field">
              <span>Canción que no puede faltar</span>
              <input name="song" value={form.song} onChange={update} placeholder="Escribe una canción" aria-label="Canción que no puede faltar" />
            </label>
          </>
        )}
        <label className="rsvp-field">
          <span>Mensaje para la pareja</span>
          <textarea name="message" value={form.message} onChange={update} placeholder="Escribe tu mensaje" aria-label="Mensaje" />
        </label>
        {status && (
          <div className={`form-status form-status-${status.type}`} role={status.type === "error" ? "alert" : "status"}>
            <span className="form-status-icon" aria-hidden="true">{status.type === "error" ? "!" : "✓"}</span>
            <strong>{status.type === "error" ? "¡Falta algo!" : "¡Todo enviado!"}</strong>
            <span>{status.message}</span>
          </div>
        )}
        <button className="button submit" type="submit">ENVIAR</button>
      </form>
      <p className="form-note">* Por favor, confirma tu asistencia antes del {wedding.rsvpDeadline}.</p>
    </section>
  );
}