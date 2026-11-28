import FloatingNavbar from "../components/FloatingNavbar";
import BackToTop from "../components/BackToTop";
import Hero from "../components/Hero";
import About from "../components/About";
import Experience from "../components/Experience";
import Projects from "../components/Projects";
import TechStack from "../components/TechStack";
import Education from "../components/Education";
import Leadership from "../components/Leadership";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import { hero } from "../data/hero";
import { aboutData } from "../data/about";
import { experiences } from "../data/experiences";
import { projects } from "../data/project";
import { techCategories } from "../data/Tech";
import { educations } from "../data/education";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-[60] rounded-lg bg-emerald-400 px-4 py-2 text-sm font-semibold text-emerald-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>

      <FloatingNavbar />
      <BackToTop />

      <main id="main" className="bg-[#060a09] text-zinc-100">
        <Hero hero={hero} />
        <About about={aboutData} />
        <Experience experiences={experiences} />
        <Projects projects={projects} />
        <TechStack tech={techCategories} />
        <Education educations={educations} />
        <Leadership />
        <Contact hero={hero} />
      </main>

      <Footer />
    </>
  );
}
