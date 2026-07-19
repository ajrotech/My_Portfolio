import { Link, useParams } from 'react-router-dom';
import { projects } from '../data';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return (
      <main className="page-shell">
        <section className="page-hero">
          <div className="container">
            <span className="section-label">Projects</span>
            <h1>Project not found.</h1>
            <p className="section-intro">The project you requested does not exist in the current portfolio list.</p>
            <Link className="btn btn-primary" to="/projects">
              Back to Projects
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="page-shell">
      <section className="project-detail">
        <div className="container detail-grid">
          <div className="detail-image-wrap">
            <img className="detail-image" src={project.image} alt={project.title} />
          </div>

          <div className="detail-copy">
            <span className="section-label">Project Detail</span>
            <h1>{project.title}</h1>
            <p className="section-intro">{project.description}</p>

            <div className="project-tech detail-tech">
              {project.tech.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="detail-highlights">
              <h2>Highlights</h2>
              <ul>
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="contact-actions">
              <Link className="btn btn-primary" to="/projects">
                Back to Projects
              </Link>
              <a className="btn btn-secondary" href={project.githubUrl} target="_blank" rel="noreferrer">
                View GitHub
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
