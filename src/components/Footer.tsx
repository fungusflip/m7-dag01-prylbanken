// Steg 3: klamrar { } kör JavaScript mitt i JSX.
export default function Footer() {
  const ar = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>© {ar} Prylbanken</p>
    </footer>
  );
}
