import { wedding } from "../data/weddingData";

export function Footer() {
  return (
    <footer className="footer-names">
      <h2>{wedding.couple}</h2>
      <p>{wedding.displayDate}</p>
    </footer>
  );
}
