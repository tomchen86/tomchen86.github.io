export default function Home() {
  const name = "Tom";
  const introduction = "I'm learning web development and exploring all sorts of cool things!";

  const projects = [
    {
      id: 1,
      title: "My First Project",
      description: "Learning Next.js by building a home for my projects and ideas.",
    },
    {
      id: 2,
      title: "My Next Project",
      description: "Building a simple todo app with React and TypeScript.",
    },
    {
      id: 3,
      title: "My Third Project",
      description: "Exploring the world of APIs and integrating them into my web applications.",
    },
  ];

  return (
    <main>
      <header className="site-header">tomchen.dev</header>

      <section className="intro" aria-labelledby="intro-title">
        <p className="eyebrow">Studying at the University of Melbourne</p>
        <h1 id="intro-title">
          Hi, I'm <span className="name">{name}</span>
        </h1>
        <p className="description">{introduction}</p>
        <a className="profile-link" href="https://github.com/tomchen86">
          My GitHub <span aria-hidden="true">↗</span>
        </a>
      </section>

      <section className="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">Projects</h2>
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            description={project.description}
          />
        ))}
      </section>
    </main>
  );
}

function ProjectCard(props: { title: string, description: string }) {
  return (
    <article className="project-card">
      <h3>{props.title}</h3>
      <p>{props.description}</p>
    </article>
  );
}
