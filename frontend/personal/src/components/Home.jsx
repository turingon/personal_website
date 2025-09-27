import Hero from "./Hero.jsx";
import About from "./About.jsx";
import Header from "./Header.jsx";
import Certificates from "./Certificates.jsx";
import Footer from "./Footer.jsx";

function Home() {
  return (
    <div>
      <header>
        <Header />
      </header>
      <main>
        <Hero />
        <About />
        <Certificates />
      </main>
      <footer>
        <Footer />
      </footer>
    </div>
  );
}

export default Home;
