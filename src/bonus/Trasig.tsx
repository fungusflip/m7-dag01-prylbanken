// Bonus · Fem små komponenter, varsitt klassiskt JSX-misstag, nu rättade.
import { formatPris } from "../utils/format.ts";

// Fel 1: class heter className i JSX
export function KlassBugg() {
  return <div className="kort">Hej</div>;
}

// Fel 2: for heter htmlFor i JSX
export function EtikettBugg() {
  return (
    <>
      <label htmlFor="namn">Ditt namn</label>
      <input id="namn" />
    </>
  );
}

// Fel 3: JavaScript i JSX måste stå inom { }
export function KlammerBugg() {
  return <p>{formatPris(40)}</p>;
}

// Fel 4: style vill ha ett objekt, inte en sträng
export function StilBugg() {
  return <p style={{ color: "red" }}>Varning</p>;
}

// Fel 5: komponentnamn måste börja med stor bokstav
export const LaddaKnapp = () => <button type="button">Ladda</button>;
export function VersalBugg() {
  return <LaddaKnapp />;
}
