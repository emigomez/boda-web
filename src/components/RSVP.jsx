import { useEffect, useRef, useState } from "react";
import { wedding } from "../data/weddingData";

const initial = {
  name: "", attendance: "", companion: "", companionNames: "",
  adults: "", children: "", allergies: "", bus: "", busTrip: "",
  hotel: "", hotelPeople: "", song: "", message: ""
};

function confirmSubmission(endpoint, submissionId) {
  return new Promise((resolve) => {
    const callbackName = `rsvpConfirm${Date.now()}`;
    const script = document.createElement("script");
    let settled = false;

    const finish = (confirmed) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timeout);
      delete window[callbackName];
      script.remove();
      resolve(confirmed);
    };

    const timeout = window.setTimeout(() => finish(false), 12000);
    window[callbackName] = (result) => finish(Boolean(result?.ok));
    script.onerror = () => finish(false);
    script.src = `${endpoint}?submissionId=${encodeURIComponent(submissionId)}&callback=${callbackName}`;
    document.head.appendChild(script);
  });
}

export function RSVP() {
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);
  const statusRef = useRef(null);

  useEffect(() => {
    if (status) statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [status]);

  function update(e) {
    setStatus("");
    const nextForm = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === "attendance" && e.target.value === "No") {
      nextForm.companion = "";
      nextForm.companionNames = "";
      nextForm.adults = "";
      nextForm.children = "";
      nextForm.allergies = "";
      nextForm.bus = "";
      nextForm.busTrip = "";
      nextForm.hotel = "";
      nextForm.hotelPeople = "";
      nextForm.song = "";
    }
    if (e.target.name === "companion" && e.target.value === "No") {
      nextForm.companionNames = "";
      nextForm.adults = "";
      nextForm.children = "";
    }
    if (e.target.name === "hotel" && e.target.value === "No") {
      nextForm.hotelPeople = "";
    }
    if (e.target.name === "bus" && e.target.value === "No") {
      nextForm.busTrip = "";
    }
    setForm(nextForm);
  }

  async function submit(e) {
    e.preventDefault();
    if (sending) return;

    const missingFields = [];
    if (!form.name.trim()) missingFields.push("tu nombre y apellidos");
    if (!form.attendance) missingFields.push("si vienes o no");
    if (form.attendance === "Sí" && !form.companion) missingFields.push("si vienes con acompañante");
    if (form.attendance === "Sí" && form.companion === "Sí") {
      if (!form.companionNames.trim()) missingFields.push("el nombre de tus acompañantes");
      if (Number(form.adults || 0) + Number(form.children || 0) < 1) {
        missingFields.push("al menos un acompañante adulto o infantil");
      }
    }
    if (form.attendance === "Sí" && !form.bus) missingFields.push("el autobús");
    if (form.attendance === "Sí" && form.bus && form.bus !== "No" && !form.busTrip) {
      missingFields.push("si usarás el autobús a la ida, a la vuelta o a ambas");
    }
    if (form.attendance === "Sí" && !form.hotel) missingFields.push("si queréis habitación en El Chiscón");
    if (form.attendance === "Sí" && form.hotel === "Sí" && Number(form.hotelPeople || 0) < 1) {
      missingFields.push("cuántas personas dormiréis en El Chiscón");
    }

    if (missingFields.length > 0) {
      setStatus({ type: "error", title: "¡Falta algo!", message: `Falta completar: ${missingFields.join(", ")}.` });
      return;
    }

    setSending(true);
    try {
      const submissionId = window.crypto?.randomUUID
        ? window.crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
      const payload = { ...form, submissionId };

      if (wedding.formEndpoint) {
        await fetch(wedding.formEndpoint, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify(payload)
        });

        const confirmed = await confirmSubmission(wedding.formEndpoint, submissionId);
        if (!confirmed) {
          setStatus({
            type: "error",
            title: "Sin confirmar",
            message: "Hemos enviado tu respuesta, pero no hemos podido confirmarla. No la envíes otra vez: escríbenos y lo comprobamos."
          });
          return;
        }
      } else {
        const answers = JSON.parse(localStorage.getItem("camila-emilio-rsvp") || "[]");
        answers.push({ ...payload, sentAt: new Date().toISOString() });
        localStorage.setItem("camila-emilio-rsvp", JSON.stringify(answers));
      }

      setStatus({ type: "success", message: "¡Respuesta recibida correctamente! Gracias por confirmarnos." });
    } catch (error) {
      const reason = error instanceof Error && error.message
        ? ` Motivo: ${error.message}.`
        : " Revisa tu conexión a Internet.";
      setStatus({ type: "error", title: "No se envió", message: `No se ha podido enviar la respuesta. Inténtalo de nuevo.${reason}` });
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="rsvp" className="rsvp section">
      <h2>Asistencia</h2>
      {status?.type === "success" ? (
        <div className="rsvp-success" ref={statusRef} role="status">
          <span className="form-status-icon" aria-hidden="true">✓</span>
          <strong>¡Todo enviado!</strong>
          <span>{status.message}</span>
          <button className="button" type="button" onClick={() => { setForm(initial); setStatus(""); }}>
            Enviar otra respuesta
          </button>
        </div>
      ) : (
      <form onSubmit={submit}>
        <label className="rsvp-field">
          <span>Nombre y apellidos *</span>
          <input name="name" value={form.name} onChange={update} placeholder="Escribe tu nombre y apellidos" autoComplete="name" aria-label="Nombre y apellidos" aria-required="true" />
        </label>
        <label className="rsvp-field">
          <span>¿Vas a venir? *</span>
          <select name="attendance" value={form.attendance} onChange={update} aria-label="Asistencia" aria-required="true">
            <option value="">Selecciona una opción</option>
            <option value="Sí">Sí</option>
            <option value="No">No</option>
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
              <>
                <label className="rsvp-field">
                  <span>Nombre y apellidos de tus acompañantes *</span>
                  <input name="companionNames" value={form.companionNames} onChange={update} placeholder="Sepáralos con comas" aria-label="Nombre y apellidos de tus acompañantes" aria-required="true" />
                </label>
                <div className="rsvp-subfield">
                  <label className="rsvp-field">
                    <span>Número de acompañantes adultos</span>
                    <input name="adults" type="number" min="0" max="10" inputMode="numeric" value={form.adults} onChange={update} placeholder="0" aria-label="Número de acompañantes adultos" />
                  </label>
                  <label className="rsvp-field">
                    <span>Número de niños con menú infantil</span>
                    <input name="children" type="number" min="0" max="10" inputMode="numeric" value={form.children} onChange={update} placeholder="0" aria-label="Número de niños con menú infantil" />
                  </label>
                </div>
              </>
            )}
            <label className="rsvp-field">
              <span>Intolerancias o alergias de todos los asistentes</span>
              <input name="allergies" value={form.allergies} onChange={update} placeholder="Indícanos cuáles" aria-label="Intolerancias o alergias de todos los asistentes" />
            </label>
            <label className="rsvp-field">
              <span>Autobús *</span>
              <select name="bus" value={form.bus} onChange={update} aria-label="Autobús" aria-required="true">
                <option value="">Selecciona una opción</option>
                <option value="No">No</option>
                <option value="Si, desde Tres Cantos">Sí, desde Tres Cantos</option>
                <option value="Si, desde Colmenar Viejo">Sí, desde Colmenar Viejo</option>
              </select>
            </label>
            {form.bus && form.bus !== "No" && (
              <label className="rsvp-field">
                <span>¿Cuándo usarás el autobús? *</span>
                <select name="busTrip" value={form.busTrip} onChange={update} aria-label="Ida o vuelta en autobús" aria-required="true">
                  <option value="">Selecciona una opción</option>
                  <option value="Ida y vuelta">Ida y vuelta</option>
                  <option value="Solo ida">Solo ida</option>
                  <option value="Solo vuelta">Solo vuelta</option>
                </select>
              </label>
            )}
            <label className="rsvp-field">
              <span>¿Queréis que os reservemos habitación en El Chiscón? *</span>
              <select name="hotel" value={form.hotel} onChange={update} aria-label="Habitación en El Chiscón" aria-required="true">
                <option value="">Selecciona una opción</option>
                <option value="Sí">Sí</option>
                <option value="No">No</option>
              </select>
            </label>
            {form.hotel === "Sí" && (
              <label className="rsvp-field">
                <span>¿Cuántas personas dormiréis? *</span>
                <input name="hotelPeople" type="number" min="1" max="10" inputMode="numeric" value={form.hotelPeople} onChange={update} placeholder="Ej.: 2" aria-label="Número de personas que dormirán en El Chiscón" aria-required="true" />
                <small className="rsvp-hint">Cuenta a todas las personas que dormirán, incluidos los niños. Si dormís tu pareja y tú, pon 2; si sois 4 con los niños, pon 4. Del tipo de habitación nos encargamos nosotros.</small>
              </label>
            )}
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
        {status && status.type !== "success" && (
          <div ref={statusRef} className={`form-status form-status-${status.type}`} role="alert">
            <span className="form-status-icon" aria-hidden="true">{status.type === "error" ? "!" : "✓"}</span>
            <strong>{status.title || (status.type === "error" ? "Revisa esto" : "¡Todo enviado!")}</strong>
            <span>{status.message}</span>
          </div>
        )}
        <button className="button submit" type="submit" disabled={sending}>
          {sending ? "ENVIANDO…" : "ENVIAR"}
        </button>
      </form>
      )}
      <p className="form-note">* Por favor, confirma tu asistencia antes del {wedding.rsvpDeadline}.</p>
    </section>
  );
}
