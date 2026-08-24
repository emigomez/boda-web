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
    const nextForm = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === "companion" && e.target.value === "No") {
      nextForm.adults = "";
      nextForm.children = "";
    }
    setForm(nextForm);
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.name || !form.attendance) {
      setStatus("Por favor, indica tu nombre y confirma si asistirás.");
      return;
    }

    try {
      if (wedding.formEndpoint) {
        const response = await fetch(wedding.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form)
        });
        if (!response.ok) throw new Error("No se pudo enviar");
      } else {
        const answers = JSON.parse(localStorage.getItem("camila-emilio-rsvp") || "[]");
        answers.push({ ...form, sentAt: new Date().toISOString() });
        localStorage.setItem("camila-emilio-rsvp", JSON.stringify(answers));
      }

      setStatus("¡Gracias! Hemos recibido tu respuesta.");
      setForm(initial);
    } catch {
      setStatus("Ha ocurrido un problema. Inténtalo de nuevo.");
    }
  }

  return (
    <section id="rsvp" className="rsvp section">
      <h2>Confirmación</h2>
      <form onSubmit={submit}>
        <label className="rsvp-field">
          <span>Nombre y apellidos *</span>
          <input name="name" value={form.name} onChange={update} placeholder="Escribe tu nombre y apellidos" aria-label="Nombre y apellidos" required />
        </label>
        <label className="rsvp-field">
          <span>Asistencia *</span>
          <select name="attendance" value={form.attendance} onChange={update} aria-label="Asistencia" required>
            <option value="">Selecciona una opción</option>
            <option value="Sí">Sí, asistiré</option>
            <option value="No">No podré asistir</option>
          </select>
        </label>
        <label className="rsvp-field">
          <span>¿Vienes con acompañante? *</span>
          <select name="companion" value={form.companion} onChange={update} aria-label="Acompañante" required>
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
          <span>Autobús</span>
          <select name="bus" value={form.bus} onChange={update}>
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
        <label className="rsvp-field">
          <span>Mensaje</span>
          <textarea name="message" value={form.message} onChange={update} placeholder="Escribe tu mensaje" aria-label="Mensaje" />
        </label>
        <button className="button submit" type="submit">ENVIAR</button>
      </form>
      <p className="form-note">* Por favor, confirma tu asistencia antes del {wedding.rsvpDeadline}.</p>
      {status && <p className="form-status" role="status">{status}</p>}
    </section>
  );
}