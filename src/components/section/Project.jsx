import { useEffect } from "react";
import {
  FaArrowLeft,
  FaArrowRight,
  FaExternalLinkAlt,
  FaGithub,
} from "react-icons/fa";
import device from "../../assets/img/optimized/device.jpg";
import emotion from "../../assets/img/optimized/emotion.jpg";
import foodies from "../../assets/img/optimized/foodies.jpg";
import landing from "../../assets/img/landing.png";
import syno from "../../assets/img/optimized/syno.jpg";
import tasker from "../../assets/img/tasker.png";
import tasknest from "../../assets/img/optimized/tasknest.jpg";
import techmart from "../../assets/img/optimized/techmart.jpg";
import tic from "../../assets/img/tic-tac-toe.png";

const projects = [
  {
    id: "synoflow",
    title: "Synoflow",
    category: "Project Management SaaS",
    description:
      "A collaborative project management platform to organize teams, manage projects, track tasks, and streamline workflows.",
    image: syno,
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
      "Redis",
    ],
    repositories: [
      {
        label: "Client repository",
        url: "https://github.com/Hridoy004/synoflow-web",
      },
    ],
    live: "https://synoflow-web-beta.vercel.app/",
    challenges: [
      "Implementing multi-tenant architecture with organizations, teams, and projects.",
      "Managing complex task workflows, role-based access control, and secure data isolation.",
    ],
    future: [
      "Introduce real-time collaboration, notifications, and advanced activity tracking.",
      "Expand reporting, analytics, and integrations to improve team productivity.",
    ],
  },
  {
    id: "tasknest",
    title: "TaskNest",
    category: "Home Services Marketplace",
    description:
      "A convenient platform to discover, book, and manage trusted home services.",
    image: tasknest,
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "TypeScript",
      "Node.js",
      "Express.js",
      "Prisma",
      "PostgreSQL",
    ],
    repositories: [
      {
        label: "Client repository",
        url: "https://github.com/Hridoy004/TaskNest-Frontend",
      },
    ],
    live: "https://tasknest-frontend-beta.vercel.app",
    challenges: [
      "Designing a reliable service booking workflow with multiple user roles.",
      "Managing service providers, bookings, and availability efficiently.",
    ],
    future: [
      "Integrate online payments and real-time booking notifications.",
      "Add provider ratings, reviews, and advanced service recommendations.",
    ],
  },
  {
    id: "tasker",
    title: "Tasker",
    category: "Productivity app",
    description:
      "A focused task manager to organize and keep track of everyday work.",
    image: tasker,
    tech: ["React", "Tailwind CSS", "JavaScript"],
    github: "https://github.com/Hridoy004/tasker",
    live: "https://tasker-ha.vercel.app/",
    challenges: [
      "Designing a clear, responsive interface for everyday task management.",
      "Keeping task state and CRUD interactions predictable.",
    ],
    future: [
      "Add authentication and cross-device task sync.",
      "Support reminders and drag-and-drop organization.",
    ],
  },
  {
    id: "landing-page",
    title: "Brillance Landing Page",
    category: "Web experience",
    description:
      "A responsive marketing page built around a clean visual hierarchy.",
    image: landing,
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/Hridoy004/brillance-the-landing-page",
    live: "https://brillance-the-landing-page-ha.vercel.app/",
    challenges: [
      "Building a consistent responsive layout across screen sizes.",
      "Keeping spacing and visual hierarchy cohesive throughout the page.",
    ],
    future: [
      "Improve accessibility and search metadata.",
      "Add an integrated contact form and subtle motion.",
    ],
  },
  {
    id: "tic-tac-toe",
    title: "Tic Tac Toe",
    category: "Interactive game",
    description:
      "A simple, responsive two-player game with clear turn and win states.",
    image: tic,
    tech: ["React", "Tailwind CSS"],
    github: "https://github.com/Hridoy004/Tic-Tac-Toe",
    live: "https://tic-tac-toe-ha.vercel.app/",
    challenges: [
      "Modeling game turns and winning combinations accurately.",
      "Making each move and game state easy to understand.",
    ],
    future: [
      "Add a single-player mode with an AI opponent.",
      "Keep score and provide a game history.",
    ],
  },
  {
    id: "foodies",
    title: "Foodies",
    category: "Responsive website",
    description:
      "A food-focused website exploring responsive layout and clean UI.",
    image: foodies,
    tech: ["HTML", "CSS"],
    github: "https://github.com/Hridoy004/foodies",
    live: "https://foodies-alpha-ten.vercel.app/",
    challenges: [
      "Building a responsive layout with foundational web technologies.",
      "Maintaining consistent spacing and visual rhythm.",
    ],
    future: [
      "Add an online ordering experience.",
      "Introduce richer interactions and reusable components.",
    ],
  },
  {
    id: "techmart",
    title: "Techmart",
    category: "E-commerce concept",
    description:
      "An e-commerce project exploring authentication, shopping flows, and administration.",
    image: techmart,
    tech: ["Angular", "Node.js", "Express", "MongoDB"],
    github: null,
    live: null,
    challenges: [
      "Connecting authentication with the shopping and order flows.",
      "Designing distinct experiences for customers and administrators.",
    ],
    future: [
      "Add product reviews, wishlists, and order tracking.",
      "Publish a public repository and live demo when available.",
    ],
  },
  {
    id: "emotion-recognition",
    title: "Facial Expression Recognition",
    category: "Machine learning",
    description:
      "A CNN-based experiment using Keras to classify emotions from facial images.",
    image: emotion,
    tech: ["Python", "Keras", "CNN"],
    github: "https://github.com/Hridoy004/Facial-Expressions-Recognition",
    live: null,
    challenges: [
      "Preparing facial image data for model training.",
      "Training and tuning a convolutional neural network.",
    ],
    future: [
      "Explore real-time webcam inference.",
      "Evaluate performance with larger, more diverse datasets.",
    ],
  },
  {
    id: "home-security",
    title: "Home Security Device",
    category: "Hardware project",
    description:
      "An Arduino, PIR, and GSM-based alarm concept that sends SMS alerts when motion is detected.",
    image: device,
    tech: ["Arduino", "PIR Sensor", "GSM Module"],
    github: "https://github.com/Hridoy004/Home-Security-Device",
    live: null,
    challenges: [
      "Integrating the motion sensor and GSM module with the Arduino.",
      "Sending useful SMS alerts in response to detected motion.",
    ],
    future: [
      "Build a mobile monitoring experience.",
      "Explore Wi-Fi connectivity and live camera support.",
    ],
  },
];

export default function Project() {
  return (
    <section id="projects" className="section">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">Selected work</p>
          <h2 className="section-title">
            A few things I&apos;ve <span>built.</span>
          </h2>
          <p>
            Experiments and projects across web development, machine learning,
            and hardware.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project, index) => (
            <article className="project-card" key={project.id}>
              <a
                className="project-image-button"
                href={`/?project=${project.id}`}
                aria-label={`View details for ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} project preview`}
                  loading="lazy"
                  decoding="async"
                  fetchPriority={index < 3 ? "auto" : "low"}
                />
                <span className="project-image-link">
                  View project <FaArrowRight />
                </span>
              </a>
              <div className="project-content">
                <p className="project-category">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
                <a
                  className="project-details-link"
                  href={`/?project=${project.id}`}
                >
                  View details <FaArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectDetails({ projectId }) {
  const project = projects.find(({ id }) => id === projectId);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.getAttribute("content");

    document.title = project
      ? `${project.title} | Shahjahan Hridoy`
      : "Project not found | Shahjahan Hridoy";
    if (project && description) {
      description.setAttribute("content", project.description);
    }

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== null && previousDescription !== undefined) {
        description.setAttribute("content", previousDescription);
      }
    };
  }, [project]);

  if (!project) {
    return (
      <section className="project-detail-section section">
        <div className="page-shell project-not-found">
          <p className="eyebrow">Project not found</p>
          <h1 className="section-title">That project isn&apos;t here.</h1>
          <a className="button button-primary" href="/#projects">
            <FaArrowLeft aria-hidden="true" /> Back to all projects
          </a>
        </div>
      </section>
    );
  }

  return (
    <section className="project-detail-section section">
      <div className="page-shell">
        <a className="project-back-link" href="/#projects">
          <FaArrowLeft aria-hidden="true" /> All projects
        </a>
        <div className="project-detail-layout">
          <div className="project-detail-visual">
            <img
              src={project.image}
              alt={`${project.title} project preview`}
              fetchPriority="high"
            />
            <p>{project.category}</p>
          </div>
          <div className="project-detail-content">
            <p className="eyebrow">Project overview</p>
            <h1>{project.title}</h1>
            <p className="project-detail-description">{project.description}</p>
            <div className="project-detail-block">
              <h2>Technology stack</h2>
              <div className="project-tags">
                {project.tech.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </div>
            <div className="project-detail-columns">
              <div className="project-detail-block">
                <h2>Challenges</h2>
                <ul>
                  {project.challenges.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="project-detail-block">
                <h2>Improvements & next steps</h2>
                <ul>
                  {project.future.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="project-detail-actions">
              {project.repositories?.map((repository) => (
                <a
                  className="button button-outline"
                  href={repository.url}
                  key={repository.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub aria-hidden="true" /> {repository.label}
                </a>
              ))}
              {project.github && (
                <a
                  className="button button-outline"
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub aria-hidden="true" /> GitHub repository
                </a>
              )}
              {!project.github && !project.repositories && (
                <span className="project-link-note">
                  Repository link not available
                </span>
              )}
              {project.live ? (
                <a
                  className="button button-primary"
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                >
                  Live project <FaExternalLinkAlt aria-hidden="true" />
                </a>
              ) : (
                <span className="project-link-note">Live demo not available</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
