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
          <span className="gift-label">Titulares</span>
          {wedding.gift.holders.map((holder) => <span key={holder}>{holder}</span>)}
          <span className="gift-label">IBAN</span>
          <span>{wedding.gift.iban}</span>
          <span className="gift-spark gift-spark-one" aria-hidden="true">✦</span>
          <span className="gift-spark gift-spark-two" aria-hidden="true">✦</span>
          <span className="gift-spark gift-spark-three" aria-hidden="true">✦</span>
        </div>
      )}
    </section>
  );
}