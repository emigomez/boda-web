import { useState } from "react";
import { wedding } from "../data/weddingData";

export function Gift() {
  const [open, setOpen] = useState(false);

  return (
    <section id="gift" className="gift section">
      <div className="line-art">✦</div>
      <h2>{wedding.gift.title}</h2>
      <p>{wedding.gift.text}</p>
      <button className="button" type="button" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? "OCULTAR DATOS" : "VER DATOS"}
      </button>
      {open && (
        <div className="gift-details">
          <strong>{wedding.gift.holder}</strong>
          <span>{wedding.gift.iban}</span>
        </div>
      )}
    </section>
  );
}