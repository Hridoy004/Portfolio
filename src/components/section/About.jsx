import {
  FaCode,
  FaGraduationCap,
  FaLaptopCode,
  FaLightbulb,
  FaMapMarkerAlt,
} from "react-icons/fa";

const facts = [
  { icon: FaMapMarkerAlt, label: "Based in", value: "Sylhet, Bangladesh" },
  { icon: FaGraduationCap, label: "Education", value: "B.Sc. in CSE · 2019–2023" },
  { icon: FaCode, label: "Problem solving", value: "300+ challenges solved" },
];

const highlights = [
  {
    icon: FaCode,
    title: "Thoughtful engineering",
    description:
      "I write clean, maintainable code to solve real problems.",
  },
  {
    icon: FaLaptopCode,
    title: "Full-stack perspective",
    description:
      "I connect intuitive frontends with reliable backend systems.",
  },
  {
    icon: FaLightbulb,
    title: "Continuous growth",
    description:
      "I explore new technologies and keep finding better ways to build.",
  },
];

export default function About() {
  return (
    <section id="about" className="section section-about">
      <div className="page-shell">
        <div className="about-layout">
          <div className="about-copy">
            <p className="eyebrow">A little about me</p>
            <h2 className="section-title">
              Turning curiosity into <span>meaningful solutions.</span>
            </h2>
            <p>
              I&apos;m Shahjahan Hridoy, a Full-Stack Developer passionate about
              building modern, scalable, and user-focused web applications. My
              journey started with a curiosity about how websites work, which
              grew into a passion for software development. I began with HTML,
              CSS, and JavaScript, then expanded my skills into React, Next.js,
              Node.js, Express.js, PostgreSQL, and Prisma through hands-on
              projects and continuous learning.
            </p>
            <p>
              I enjoy working across the entire development process—from
              crafting intuitive, accessible user interfaces to designing
              robust APIs, managing databases, and implementing reliable
              backend logic. I focus on clean, maintainable code and practical
              solutions that deliver real value. Beyond coding, I enjoy
              exploring new technologies, reading about software engineering,
              and continuously improving my skills.
            </p>
            <div className="about-facts" aria-label="Professional highlights">
              {facts.map(({ icon: Icon, label, value }) => (
              <article className="about-fact" key={label}>
                <Icon aria-hidden="true" />
                <span>
                  <small>{label}</small>
                  <strong>{value}</strong>
                </span>
              </article>
              ))}
            </div>
            <p className="eyebrow about-values-label">What I bring</p>
            <div className="highlight-grid">
              {highlights.map(({ icon: Icon, title, description }) => (
                <article className="highlight-card" key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
