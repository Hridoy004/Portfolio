import "./App.css";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import About from "./components/section/About";
import Contact from "./components/section/Contact";
import Education from "./components/section/Education";
import Home from "./components/section/Home";
import Project, { ProjectDetails } from "./components/section/Project";
import Skills from "./components/section/Skills";

function App() {
  const projectId = new URLSearchParams(window.location.search).get("project");

  if (projectId) {
    return (
      <>
        <Navbar homePath="/" />
        <main>
          <ProjectDetails projectId={projectId} />
        </main>
        <Footer homePath="/" />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main>
        <Home />
        <About />
        <Education />
        <Skills />
        <Project />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
