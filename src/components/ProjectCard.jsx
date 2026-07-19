import { Link } from 'react-router-dom';
import { IconCode, IconBriefcase, IconSpark } from './Icons';

const categoryIcons = {
  web: IconCode,
  ai: IconSpark,
  embedded: IconBriefcase
};

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <Link className="project-card-link" to={`/projects/${project.slug}`}>
        <div className="project-image-wrap">
          <img src={project.image} alt={project.title} className="project-image" />
          <span className="project-category">
            {(() => {
              const Icon = categoryIcons[project.category] || IconSpark;
              return <Icon className="pill-icon" />;
            })()}
            {project.category}
          </span>
        </div>
        <div className="project-body">
          <h3>{project.title}</h3>
          <p>{project.summary}</p>
          <div className="project-tech">
            {project.tech.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}
