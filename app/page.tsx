type Project = {
  title: string;
  description: string;
  tech: string;
  links: { label: string; href: string }[];
};

const mainProjects: Project[] = [
  {
    title: "Shared Expense Tracker",
    description:
      "An offline-first mobile app for tracking expenses alone or with others, with encrypted sharing. I am the product owner: I set the scope and requirements, and direct the AI agents that write the code.",
    tech: "TypeScript, React Native, PostgreSQL, SQLite, Cloudflare Workers",
    links: [{ label: "GitHub", href: "https://github.com/tomchen86/shared-expense-tracker" }],
  },
  {
    title: "Engineering Playbook",
    description:
      "A workflow for one developer and a team of AI agents. Different agents write the specification, the code and the review, and a person approves every merge.",
    tech: "Python, Bash, GitHub Actions, Claude Code, Codex",
    links: [{ label: "GitHub", href: "https://github.com/tomchen86/engineering-playbook" }],
  },
  {
    title: "photocase",
    description:
      "A photo library app for Mac, iPhone and iPad, in development. Photos are never imported: they stay in your own folder, and categories and search find them.",
    tech: "Swift",
    links: [{ label: "GitHub", href: "https://github.com/tomchen86/photocase" }],
  },
];

const earlierProjects: Project[] = [
  {
    title: "Pathological Voice Classification",
    description: "Ranked 14th of 371 in AI CUP 2023, a Taiwan Ministry of Education competition.",
    tech: "Python, TensorFlow, 2023",
    links: [
      {
        label: "GitHub",
        href: "https://github.com/tomchen86/ai-cup-2023-pathological-voice-classification",
      },
    ],
  },
  {
    title: "3D Maze",
    description:
      "A 3D maze game built in a team of two, which placed second among the course projects. It has first-person and third-person views, multi-floor mazes, two-player matches over TCP sockets, and a map editor that rejects mazes with no solution. The finished version is lost, so the repository holds an earlier development version and the full report.",
    tech: "Java, JavaFX, 2022",
    links: [{ label: "GitHub", href: "https://github.com/tomchen86/java-3d-maze" }],
  },
  {
    title: "Fly To Space",
    description: "A small space shooter that runs in the browser. Needs a keyboard.",
    tech: "JavaScript, 2021",
    links: [
      { label: "Play", href: "https://tomchen.dev/fly-to-space/" },
      { label: "GitHub", href: "https://github.com/tomchen86/fly-to-space" },
    ],
  },
];

export default function Home() {
  return (
    <main>
      <header className="site-header">tomchen.dev</header>

      <section className="intro" aria-labelledby="intro-title">
        <p className="eyebrow">
          Master of Software Engineering student, University of Melbourne
        </p>
        <h1 id="intro-title">
          Hi, I'm <span className="name">Tom Chen</span>
        </h1>
        <p className="description">
          I turn product requirements into tested software by directing AI coding agents through
          clear specifications, automated checks and independent review. My background is in
          electrical engineering and machine learning. I graduate in June 2027.
        </p>
        <nav className="links" aria-label="Contact">
          <a href="https://github.com/tomchen86">GitHub</a>
          <a href="https://www.linkedin.com/in/han-tang-chen">LinkedIn</a>
          <a href="mailto:tomchen0806@icloud.com">Email</a>
        </nav>
      </section>

      <section className="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        {mainProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>

      <section className="projects earlier" aria-labelledby="earlier-title">
        <h2 id="earlier-title">Earlier work</h2>
        {earlierProjects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>
    </main>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p className="tech">{project.tech}</p>
      <div className="links">
        {project.links.map((link) => (
          <a key={link.href} href={link.href} aria-label={`${project.title}: ${link.label}`}>
            {link.label}
          </a>
        ))}
      </div>
    </article>
  );
}
