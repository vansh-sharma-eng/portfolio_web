import { PROJECTS } from '../data/vansh';

export default function Projects() {
  return (
    <section id="projects" className="section reveal">
      <div className="wrap">
        <div className="section-head">
          <h2>Projects</h2>
          <span className="section-kicker">Selected work</span>
        </div>
        <div className="projects-list">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-meta">
                <div className="project-num">{project.number}</div>
                <h3>{project.title}</h3>
                <div className="stack-list">
                  {project.stack.map((tech) => (
                    <span className="stack-tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                {(project.liveUrl || project.githubUrl) && (
                  <div className="project-links">
                    {project.liveUrl && (
                      <a
                        href={https://job-tracker-three-bice.vercel.app/}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-small"
                      >
                        Live Demo ↗
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={https://github.com/vansh-sharma-eng/JobTracker.git}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-small btn-ghost"
                      >
                        GitHub ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
              <div className="project-body">
                <p>{project.summary}</p>
                <ul>
                  {project.highlights.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
