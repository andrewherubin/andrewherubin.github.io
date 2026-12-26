function ProjectCard({ title, description, page, repo, tags = [] }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <h3>{title}</h3>
        {tags.length > 0 && (
          <div className="tags">
            {tags.map((tag) => (
              <span className="tag" key={tag}>{tag}</span>
            ))}
          </div>
        )}
      </div>
      <p>{description}</p>
      <div className="project-links">
        {page && (
          <a href={page} target="_blank" rel="noopener noreferrer" className="project-link primary-link">
            Open project page
          </a>
        )}
        {repo && (
          <a href={repo} target="_blank" rel="noopener noreferrer" className="project-link">
            Source
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
