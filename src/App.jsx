
import { useEffect } from "react";
import { Particles } from "./components/portfolio/Particles";
import { Loader } from "./components/portfolio/Loader";
import { ScrollProgress } from "./components/portfolio/ScrollProgress";
import { Nav } from "./components/portfolio/Nav";
import { Hero } from "./components/portfolio/Hero";
import { About } from "./components/portfolio/About";
import { Skills } from "./components/portfolio/Skills";
import { Projects } from "./components/portfolio/Projects";
import { Services } from "./components/portfolio/Services";
import { Testimonials } from "./components/portfolio/Testimonials";
import { Contact } from "./components/portfolio/Contact";
import { Footer } from "./components/portfolio/Footer";

export default function App() {
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const sysPref = window.matchMedia("(prefers-color-scheme: light)").matches;
    if (saved === "light" || (!saved && sysPref)) {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, []);

  return (
    <main className="noise-bg relative min-h-screen overflow-hidden" style={{ backgroundColor: "var(--background)", color: "var(--foreground)" }}>
      <Loader />
      <ScrollProgress />
      <Particles />
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Services />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
