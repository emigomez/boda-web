import { useState } from "react";
import { wedding } from "../data/weddingData";

export function Gift() {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  async function copyIban() {
    try {
      await navigator.clipboard.writeText(wedding.gift.iban.replaceAll(" ", ""));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section id="gift" className="gift section">
      <div className="line-art">✦</div>
      <h2>{wedding.gift.title}</h2>
      <p>{wedding.gift.text}</p>
      <button className="button" type="button" aria-expanded={open} aria-controls="gift-details" onClick={() => setOpen(!open)}>
        {open ? "OCULTAR DATOS" : "VER DATOS"}
      </button>
      {open && (
        <div className="gift-details" id="gift-details">
          <span className="gift-label">Titular</span>
          {wedding.gift.holders.map((holder) => <span key={holder}>{holder}</span>)}
          <span className="gift-label">IBAN</span>
          <span>{wedding.gift.iban}</span>
          <small className="gift-note">La cuenta está a nombre de Emilio: poned ese nombre como beneficiario aunque seáis familia de Camila, para que el banco no os dé aviso de nombre no coincidente.</small>
          <button className="copy-iban" type="button" onClick={copyIban} aria-live="polite">
            {copied ? "IBAN copiado ✓" : "Copiar IBAN"}
          </button>
          <span className="gift-spark gift-spark-one" aria-hidden="true">✦</span>
          <span className="gift-spark gift-spark-two" aria-hidden="true">✦</span>
          <span className="gift-spark gift-spark-three" aria-hidden="true">✦</span>
        </div>
      )}
    </section>
  );
}