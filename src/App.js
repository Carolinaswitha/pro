import './App.css';
import About from './compenents/About';
import Blog from './compenents/Blog';
import Contact from './compenents/Contact';
import Header from './compenents/Header';
import HomePage from './compenents/HomePage';
import MobileRepair from './compenents/MobileRepair';
import Navbar from './compenents/Navbar';

function App() {
  return (
    <div>
      <Header />
      <Navbar />

      {/* --- Sections with IDs (MUST match Navbar items) --- */}
      <section id="Home">
        <HomePage />
      </section>

      <section id="About">
        <About />
      </section>

      <section id="Blog">
        <Blog />
      </section>

      <section id="Contact Us">
        <Contact />
      </section>

      <section id="Repair">
        <MobileRepair />
      </section>

    </div>
  );
}

export default App;
