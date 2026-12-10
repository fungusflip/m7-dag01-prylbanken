// Steg 4: ett kort som använder formatPris från steg 1.
import { formatPris } from "../utils/format.ts";

export default function PrylKort() {
  return (
    <article className="kort">
      <div className="kort__bild" aria-hidden="true">🔧</div>
      <h3>Borrmaskin</h3>
      <p className="kort__kategori">Verktyg</p>
      <p className="kort__pris">{formatPris(40)} per dag</p>
    </article>
  );
}
