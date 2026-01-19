import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Experience from "./pages/Experience";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <div className="app-container">
      <section id="home">
        <Home />
      </section>
      <About />
      <Experience />
      <Services />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
