import "./App.css";

import AboutMe from "./components/AboutMe";
import Certifications from "./components/Certifications";
import Contact from "./components/Contact";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Introduction from "./components/Introduction";
import PageShell from "./components/layout/PageShell";
import Projects from "./components/Projects";
import ScrollToTopButton from "./components/ScrollToTopButton";
import Technologies from "./components/Technologies";
import useReveal from "./hooks/useReveal";

function App() {
  useReveal();
  return (
    <PageShell>
      <Header />
      <main>
        <Introduction />
        <AboutMe />
        <Experience />
        <Projects />
        <Technologies />
        <Education />
        <Certifications />
      </main>
      <div className="grid-fade">
        <Contact />
        <Footer />
      </div>
      <ScrollToTopButton />
    </PageShell>
  );
}

export default App;
