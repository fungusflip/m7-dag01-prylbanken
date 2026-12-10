// Steg 6: App är toppen av trädet, fragment <> </> som rot.
import Header from "./components/Header.tsx";
import Prylar from "./components/Prylar.tsx";
import Footer from "./components/Footer.tsx";

export default function App() {
  return (
    <>
      <Header />
      <main id="start">
        <Prylar />
      </main>
      <Footer />
    </>
  );
}
