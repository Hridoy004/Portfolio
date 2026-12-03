import {
  FaArrowDown,
  FaArrowRight,
  FaCode,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";
import cv from "../../assets/cv/Shahjahan_Hridoy_Resume.pdf";
import portrait from "../../assets/img/optimized/my-pic.jpg";

export default function Home() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-shell page-shell">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="status-dot" /> Available for opportunities
          </p>
          <p className="hero-intro">Hello, I&apos;m</p>
          <h1>
            Shahjahan <span>Hridoy</span>
          </h1>
          <h2>Junior Full-Stack Developer</h2>
          <p className="hero-description">
            I build end-to-end web applications with React, Next.js, Node.js,
            and PostgreSQL—from polished interfaces to reliable backend systems.
          </p>
          <div className="hero-actions">
            <a
              className="button button-primary"
              href={cv}
              download="Shahjahan_Hridoy_Resume.pdf"
            >
              Download resume <FaArrowRight aria-hidden="true" />
            </a>
            <a className="button button-quiet" href="#projects">
              Explore my work <FaArrowDown aria-hidden="true" />
            </a>
          </div>
          <div className="hero-socials" aria-label="Social profiles">
            <span>Find me on</span>
            <a
              href="https://github.com/Hridoy004"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/shahjahan-hridoy/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-glow" aria-hidden="true" />
          <div className="hero-photo-frame">
            <img
              className="hero-portrait"
              src={portrait}
              alt="Professional portrait of a junior full-stack developer"
              width="900"
              height="900"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <div className="hero-floating-card hero-floating-card-stack">
            <span className="float-icon"><FaCode aria-hidden="true" /></span>
            <span>
              <strong>Full-Stack Developer</strong>
              <small>Frontend · Backend · APIs</small>
            </span>
          </div>
          <div className="hero-photo-orbit hero-photo-orbit-one" aria-hidden="true" />
          <div className="hero-photo-orbit hero-photo-orbit-two" aria-hidden="true" />
        </div>
      </div>
      <a className="scroll-cue" href="#about">
        <span /> Scroll to explore
      </a>
    </section>
  );
}
