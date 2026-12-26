import ProjectCard from "./ProjectCard.jsx";

const projects = [
  {
    title: "Godot Game Template",
    description:
      "A cloneable Godot 4 starter template with tests, CI, agent instructions, a single-exe installer workflow, in-game update scaffolding, and host/join multiplayer over Tailscale.",
    page: "https://andrewherubin.github.io/godot-game-template/",
    repo: "https://github.com/andrewherubin/godot-game-template",
    tags: ["Godot", "Template", "CI"],
  },
  {
    title: "Janus",
    description:
      "A co-op historical mercenary shooter project with a deterministic rules core, tested gameplay systems, and a browser-playable page.",
    page: "https://andrewherubin.github.io/Janus/",
    repo: "https://github.com/andrewherubin/Janus",
    tags: ["Godot", "Game"],
  },
  {
    title: "Iron Charter",
    description:
      "A dark-industrial strategy card game about competing organizations contesting a capital.",
    page: "https://andrewherubin.github.io/iron-charter/",
    repo: "https://github.com/andrewherubin/iron-charter",
    tags: ["Godot", "Game"],
  },
  {
    title: "Cookbook API",
    description:
      "A REST API for managing recipes and searching by ingredients.",
    repo: "https://github.com/andrewherubin/cookbook-api",
    tags: ["API"],
  },
];

function Projects() {
  return (
    <section id="projects">
      <div className="section-header">
        <h2>Projects</h2>
        <p className="section-lead">Open a project page or jump straight to the source.</p>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
