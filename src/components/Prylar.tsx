// Steg 5: Prylar är parent, PrylKort är children.
import PrylKort from "./PrylKort.tsx";

export default function Prylar() {
  return (
    <section id="prylar" aria-labelledby="prylar-rubrik">
      <h2 id="prylar-rubrik">Prylar att låna</h2>
      <div className="prylar">
        <PrylKort />
        <PrylKort />
        <PrylKort />
      </div>
    </section>
  );
}
