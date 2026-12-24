import ProjectCard from "./ProjectCard.jsx";

const projects = [
  {
    title: "Janus",
    description:
      "A co-op historical mercenary shooter (1-6 players). Hosted page: https://andrewherubin.github.io/Janus/",
    link: "https://andrewherubin.github.io/Janus/",
  },
  {
    title: "Iron Charter",
    description:
      "A dark-industrial strategy card game about competing organizations contesting a capital. Hosted page: https://andrewherubin.github.io/iron-charter/",
    link: "https://andrewherubin.github.io/iron-charter/",
  },
];

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      {projects.map((project, idx) => (
        <ProjectCard key={idx} {...project} />
      ))}
    </section>
  );
}

export default Projects;
