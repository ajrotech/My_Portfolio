import ProjectsSection from '../components/ProjectsSection';

export default function ProjectsPage() {
  return (
    <main className="page-shell">
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Projects</span>
          <h1>Browse the full project list and open any card for details.</h1>
          <p className="section-intro">
            Use the filters to narrow the portfolio by category and click any project to view its dedicated detail page.
          </p>
        </div>
      </section>

      <ProjectsSection showFilters />
    </main>
  );
}
