import { wedding } from "../data/weddingData";

export function Footer() {
  return (
    <footer className="footer-names">
      <h2>{wedding.couple}</h2>
      <p>3 de Julio del 2027</p>
    </footer>
  );
}
