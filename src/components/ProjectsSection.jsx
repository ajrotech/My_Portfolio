import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { projectFilters, projects } from '../data';
import ProjectCard from './ProjectCard';
import ProjectFilters from './ProjectFilters';

export default function ProjectsSection({ showFilters = true, limit = null, ctaText = 'View All Projects' }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredProjects = useMemo(() => {
    const visible = activeFilter === 'all' ? projects : projects.filter((project) => project.category === activeFilter);
    return limit ? visible.slice(0, limit) : visible;
  }, [activeFilter, limit]);

  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <div className="section-heading">
          <div>
            <span className="section-label">Projects</span>
            <h2>Selected work across web, AI, and embedded builds</h2>
          </div>
          {showFilters && <ProjectFilters filters={projectFilters} activeFilter={activeFilter} onChange={setActiveFilter} />}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        {limit ? (
          <div className="projects-footer">
            <Link className="btn btn-secondary" to="/projects">
              {ctaText}
            </Link>
          </div>
        ) : null}
      </div>
    </section>
  );
}
