import {
  FaClock,
  FaCode,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaJs,
  FaKey,
  FaLightbulb,
  FaNodeJs,
  FaProjectDiagram,
  FaReact,
  FaShieldAlt,
  FaSitemap,
  FaUsers,
  FaGraduationCap,
} from "react-icons/fa";
import {
  SiC,
  SiCplusplus,
  SiDocker,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiPostman,
  SiPostgresql,
  SiPrisma,
  SiReactquery,
  SiRedis,
  SiShadcnui,
  SiTailwindcss,
  SiTypescript,
  SiZod,
} from "react-icons/si";

const groups = [
  {
    name: "Languages",
    description: "The foundations I use to solve problems and build for the web",
    skills: [
      ["JavaScript", FaJs, "yellow"],
      ["TypeScript", SiTypescript, "blue"],
      ["C", SiC, "blue"],
      ["C++", SiCplusplus, "purple"],
    ],
  },
  {
    name: "Frontend",
    description: "Responsive, accessible interfaces and modern UI workflows",
    skills: [
      ["HTML5", FaHtml5, "orange"],
      ["CSS3", FaCss3Alt, "blue"],
      ["React", FaReact, "cyan"],
      ["Next.js", SiNextdotjs, "white"],
      ["Tailwind CSS", SiTailwindcss, "cyan"],
      ["shadcn/ui", SiShadcnui, "white"],
      ["TanStack Query", SiReactquery, "red"],
    ],
  },
  {
    name: "Backend & databases",
    description: "APIs, validation, application logic, and data persistence",
    skills: [
      ["Node.js", FaNodeJs, "green"],
      ["Express.js", SiExpress, "white"],
      ["REST APIs", FaCode, "purple"],
      ["Zod", SiZod, "blue"],
      ["PostgreSQL", SiPostgresql, "blue"],
      ["MySQL", SiMysql, "blue"],
      ["MongoDB", SiMongodb, "green"],
      ["Redis", SiRedis, "red"],
      ["Prisma ORM", SiPrisma, "cyan"],
    ],
  },
  {
    name: "Tools & engineering",
    description: "Developer workflow and architecture concepts used in projects",
    skills: [
      ["Git", FaGitAlt, "orange"],
      ["GitHub", FaGithub, "white"],
      ["Docker · fundamentals", SiDocker, "blue"],
      ["Postman", SiPostman, "orange"],
      ["OAuth", FaKey, "yellow"],
      ["RBAC", FaShieldAlt, "cyan"],
      ["Multi-tenancy", FaSitemap, "purple"],
      ["Data structures & algorithms", FaProjectDiagram, "green"],
    ],
  },
  {
    name: "How I work",
    description: "Habits I bring to learning, collaboration, and delivery",
    skills: [
      ["Problem solving", FaLightbulb, "yellow"],
      ["Team collaboration", FaUsers, "cyan"],
      ["Time management", FaClock, "blue"],
      ["Quick learner", FaGraduationCap, "purple"],
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="section section-muted">
      <div className="page-shell">
        <div className="section-heading">
          <p className="eyebrow">My developer toolkit</p>
          <h2 className="section-title">Skills for building <span>useful software.</span></h2>
          <p>
            Technologies and engineering practices I&apos;ve applied across
            hands-on projects. I focus on practical experience, not arbitrary
            proficiency scores.
          </p>
        </div>
        <div className="skill-groups">
          {groups.map((group) => (
            <article className="skill-group" key={group.name}>
              <div className="skill-group-heading">
                <h3>{group.name}</h3>
                <p>{group.description}</p>
              </div>
              <div className="skill-list">
                {group.skills.map(([name, Icon, color]) => (
                  <div className="skill-chip" key={name}>
                    <Icon className={`skill-icon icon-${color}`} aria-hidden="true" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
