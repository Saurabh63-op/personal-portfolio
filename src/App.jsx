import { useEffect } from "react";
import { Loader } from "./components/portfolio/Loader";
import { ScrollProgress } from "./components/portfolio/ScrollProgress";
import { Nav } from "./components/portfolio/Nav";
import { Hero } from "./components/portfolio/Hero";
import { About } from "./components/portfolio/About";
import { Projects } from "./components/portfolio/Projects";
import { Skills } from "./components/portfolio/Skills";
import { Services } from "./components/portfolio/Services";
import { Testimonials } from "./components/portfolio/Testimonials";
import { Contact } from "./components/portfolio/Contact";
import { Footer } from "./components/portfolio/Footer";

export default function App() {
  useEffect(() => {
    const saved = localStorage.getItem("theme");
    const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", saved === "dark" || (!saved && sysDark));
    // old versions stored "light" as a class; make sure it is gone
    document.documentElement.classList.remove("light");
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-clip bg-background text-foreground">
      <Loader />
      <ScrollProgress />
      <Nav />
      <Hero />
      <About />
      <Services />
      <Projects />
      <Skills />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
