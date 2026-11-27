import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { X } from "lucide-react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CustomCursor from "./components/CustomCursor";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Experience from "./sections/Experience";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import Contact from "./sections/Contact";

import "./App.css";

function App() {
  const [resumeNotice, setResumeNotice] = useState(false);

  const handleResumeAction = () => {
    setResumeNotice(true);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <CustomCursor />

      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar onResumeAction={handleResumeAction} />

      <main id="main-content">
        <Hero onResumeAction={handleResumeAction} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Services />
        <Contact />
      </main>

      <Footer />

      {resumeNotice && (
        <div className="toast-notice" role="status" aria-live="polite">
          <span>
            Resume download will be available soon. Feel free to reach out via the contact section
            below.
          </span>
          <button
            type="button"
            className="toast-notice__close"
            onClick={() => setResumeNotice(false)}
            aria-label="Dismiss notification"
          >
            <X size={16} />
          </button>
        </div>
      )}
    </MotionConfig>
  );
}

export default App;
