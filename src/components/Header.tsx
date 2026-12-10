// Steg 2: första komponenten, en funktion som returnerar JSX.
export default function Header() {
  return (
    <header className="header">
      <h1>Prylbanken</h1>
      <p className="header__slogan">Låna prylar av dina grannar</p>
      <nav aria-label="Huvudmeny">
        <a href="#start">Start</a>
        <a href="#prylar">Prylar</a>
        <a href="#om-oss">Om oss</a>
      </nav>
    </header>
  );
}
