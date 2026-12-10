// Steg 1: formatPris gör om ett tal till text med "kr" efter.
export function formatPris(pris: number): string {
  // toLocaleString("sv-SE") ger mellanrum mellan tusentalen, t.ex. "4 200"
  return `${pris.toLocaleString("sv-SE")} kr`;
}
